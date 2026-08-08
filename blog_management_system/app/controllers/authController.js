const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userSchema");
const generateSecretKey = require("../utils/secrateKey");
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/genrateToken");

class AuthController {
  register = async (req, res) => {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({
          success: false,
          message: "Name, email and password are required",
        });
      }

      if (password.length < 8) {
        return res.status(400).json({
          success: false,
          message: "Password must be at least 8 characters",
        });
      }

      const existingUser = await User.findOne({ email: email.toLowerCase() });
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: "Email already registered",
        });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const newUser = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "user", 
      });

      return res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong during registration",
        error: error.message,
      });
    }
  };

  becomeWriter = async (req, res) => {
    try {
      const user = req.user;

      if (user.role === "admin") {
        return res.status(400).json({
          success: false,
          message: "Admins cannot change their role",
        });
      }

      if (user.role === "writer") {
        return res.status(400).json({
          success: false,
          message: "You are already a writer",
        });
      }

      user.role = "writer";
      await user.save();

      return res.status(200).json({
        success: true,
        message: "You are now a writer",
        data: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while updating role",
        error: error.message,
      });
    }
  };

  login = async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Email and password are required",
        });
      }

      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      if (!user.isActive) {
        return res.status(403).json({
          success: false,
          message: "Your account has been blocked",
        });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      const accessToken = generateAccessToken(user);
      const refreshToken = generateRefreshToken(user);
      const secretKey = generateSecretKey();

      user.refreshToken = refreshToken;
      user.secretKey = secretKey;
      await user.save();

      return res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
          accessToken,
          refreshToken,
          secretKey,
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong during login",
        error: error.message,
      });
    }
  };

  refreshToken = async (req, res) => {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        return res.status(400).json({
          success: false,
          message: "Refresh token is required",
        });
      }

      let decoded;
      try {
        decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
      } catch (err) {
        return res.status(401).json({
          success: false,
          message: "Invalid or expired refresh token",
        });
      }

      const user = await User.findById(decoded.id);

      if (!user || user.refreshToken !== refreshToken) {
        return res.status(401).json({
          success: false,
          message: "Invalid refresh token",
        });
      }

      const newAccessToken = generateAccessToken(user);

      return res.status(200).json({
        success: true,
        message: "Access token refreshed",
        data: { accessToken: newAccessToken },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while refreshing token",
        error: error.message,
      });
    }
  };

  logout = async (req, res) => {
    try {
      const user = req.user;

      user.refreshToken = null;
      user.secretKey = null;
      await user.save();

      return res.status(200).json({
        success: true,
        message: "Logged out successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong during logout",
        error: error.message,
      });
    }
  };
}

module.exports = new AuthController();