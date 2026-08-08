const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const sendEmail = require("../utils/sendEmail");
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/generateToken");

class AuthController {
  async register(req, res) {
    try {
      const { name, email, password, phone } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({
          success: false,
          message: "please fill all required fields",
        });
      }

      const existingUser = await User.findOne({ email: email });

      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "user already exists with this email",
        });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const verifyToken = crypto.randomBytes(20).toString("hex");

      const newUser = await User.create({
        name,
        email,
        password: hashedPassword,
        phone,
        verifyToken,
      });

      try {
        const verifyUrl = `${process.env.CLIENT_URL}/verify-email/${verifyToken}`;
        await sendEmail({
          email: newUser.email,
          subject: "Verify your email",
          html: `<p>Hello ${newUser.name}, please click the link to verify your email</p><a href="${verifyUrl}">${verifyUrl}</a>`,
        });
      } catch (emailError) {
        console.log("email not sent", emailError.message);
      }

      return res.status(201).json({
        success: true,
        message: "user registered successfully, please verify your email",
        data: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
        },
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while registering user",
        error: error.message,
      });
    }
  }

  async verifyEmail(req, res) {
    try {
      const { token } = req.params;

      const user = await User.findOne({ verifyToken: token });

      if (!user) {
        return res.status(400).json({
          success: false,
          message: "invalid or expired verification token",
        });
      }

      user.isVerified = true;
      user.verifyToken = undefined;
      await user.save();

      return res.status(200).json({
        success: true,
        message: "email verified successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while verifying email",
        error: error.message,
      });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "please provide email and password",
        });
      }

      const user = await User.findOne({ email: email });

      if (!user || user.isDeleted) {
        return res.status(400).json({
          success: false,
          message: "invalid email or password",
        });
      }

      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({
          success: false,
          message: "invalid email or password",
        });
      }

      const accessToken = generateAccessToken(user._id, user.role);
      const refreshToken = generateRefreshToken(user._id);

      user.refreshToken = refreshToken;
      await user.save();

      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      return res.status(200).json({
        success: true,
        message: "login successful",
        accessToken: accessToken,
        data: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while login",
        error: error.message,
      });
    }
  }

  async refreshToken(req, res) {
    try {
      const token = req.cookies.refreshToken;

      if (!token) {
        return res.status(401).json({
          success: false,
          message: "refresh token not found",
        });
      }

      const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);

      const user = await User.findById(decoded.id);

      if (!user || user.refreshToken !== token) {
        return res.status(401).json({
          success: false,
          message: "refresh token invalid",
        });
      }

      const newAccessToken = generateAccessToken(user._id, user.role);

      return res.status(200).json({
        success: true,
        accessToken: newAccessToken,
      });
    } catch (error) {
      console.log(error);
      return res.status(401).json({
        success: false,
        message: "refresh token expired or invalid",
        error: error.message,
      });
    }
  }

  async logout(req, res) {
    try {
      const token = req.cookies.refreshToken;

      if (token) {
        const user = await User.findOne({ refreshToken: token });
        if (user) {
          user.refreshToken = "";
          await user.save();
        }
      }

      res.clearCookie("refreshToken");

      return res.status(200).json({
        success: true,
        message: "logout successful",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while logout",
        error: error.message,
      });
    }
  }

  async forgotPassword(req, res) {
    try {
      const { email } = req.body;

      const user = await User.findOne({ email: email });

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "no user found with this email",
        });
      }

      const resetToken = crypto.randomBytes(20).toString("hex");

      user.resetPasswordToken = resetToken;
      user.resetPasswordExpire = Date.now() + 15 * 60 * 1000; // 15 min
      await user.save();

      const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

      try {
        await sendEmail({
          email: user.email,
          subject: "Reset your password",
          html: `<p>Click the link below to reset your password. This link is valid for 15 minutes.</p><a href="${resetUrl}">${resetUrl}</a>`,
        });
      } catch (emailError) {
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save();
        return res.status(500).json({
          success: false,
          message: "email could not be sent",
        });
      }

      return res.status(200).json({
        success: true,
        message: "reset password email sent",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong in forgot password",
        error: error.message,
      });
    }
  }

  async resetPassword(req, res) {
    try {
      const { token, password } = req.body;

      if (!token || !password) {
        return res.status(400).json({
          success: false,
          message: "token and new password are required",
        });
      }

      const user = await User.findOne({
        resetPasswordToken: token,
        resetPasswordExpire: { $gt: Date.now() },
      });

      if (!user) {
        return res.status(400).json({
          success: false,
          message: "reset token invalid or expired",
        });
      }

      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
      user.resetPasswordToken = undefined;
      user.resetPasswordExpire = undefined;
      await user.save();

      return res.status(200).json({
        success: true,
        message: "password reset successful, please login",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while resetting password",
        error: error.message,
      });
    }
  }

  async changePassword(req, res) {
    try {
      const { oldPassword, newPassword } = req.body;

      const user = await User.findById(req.user._id);

      const isMatch = await bcrypt.compare(oldPassword, user.password);

      if (!isMatch) {
        return res.status(400).json({
          success: false,
          message: "old password is incorrect",
        });
      }

      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(newPassword, salt);
      await user.save();

      return res.status(200).json({
        success: true,
        message: "password changed successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while changing password",
        error: error.message,
      });
    }
  }

  // @route GET /api/auth/profile
  async getProfile(req, res) {
    try {
      const user = await User.findById(req.user._id).select(
        "-password -refreshToken"
      );

      return res.status(200).json({
        success: true,
        data: user,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while getting profile",
        error: error.message,
      });
    }
  }

  // @route PUT /api/auth/profile
  async updateProfile(req, res) {
    try {
      const { name, phone } = req.body;

      const user = await User.findById(req.user._id);

      if (name) user.name = name;
      if (phone) user.phone = phone;

      // if image uploaded via multer + cloudinary
      if (req.file) {
        user.profileImage = req.file.path;
      }

      await user.save();

      return res.status(200).json({
        success: true,
        message: "profile updated successfully",
        data: {
          id: user._id,
          name: user.name,
          phone: user.phone,
          profileImage: user.profileImage,
        },
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while updating profile",
        error: error.message,
      });
    }
  }
}

module.exports = new AuthController();
