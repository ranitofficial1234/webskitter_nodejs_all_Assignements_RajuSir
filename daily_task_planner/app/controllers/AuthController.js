const crypto = require("crypto");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");

class AuthController {
  async signup(req, res) {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({
          success: false,
          message: "Name, email and password are required",
        });
      }

      const existingUser = await User.findOne({ email });

      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "A user with this email already exists",
        });
      }

      const verificationToken = crypto.randomBytes(32).toString("hex");

      const user = await User.create({
        name,
        email,
        password,
        verificationToken,
      });

      const verifyUrl = `${process.env.BASE_URL}/api/auth/verify-email/${verificationToken}`;

      try {
        await sendEmail({
          to: user.email,
          subject: "Verify your Daily Task Planner account",
          html: `
            <h2>Welcome, ${user.name}!</h2>
            <p>Please verify your email by clicking the link below:</p>
            <a href="${verifyUrl}">${verifyUrl}</a>
          `,
        });
      } catch (error) {
        console.error("Email sending failed:", error.message);
      }

      return res.status(201).json({
        success: true,
        message:
          "Signup successful. Please check your email to verify your account.",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async verifyEmail(req, res) {
    try {
      const { token } = req.params;

      const user = await User.findOne({ verificationToken: token });

      if (!user) {
        return res.status(400).json({
          success: false,
          message: "Invalid or expired verification link",
        });
      }

      user.isVerified = true;
      user.verificationToken = undefined;

      await user.save();

      return res.status(200).json({
        success: true,
        message: "Email verified successfully. You can now log in.",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Email and password are required",
        });
      }

      const user = await User.findOne({ email }).select("+password");

      if (!user || !(await user.password)) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      if (!user.isVerified) {
        return res.status(403).json({
          success: false,
          message: "Please verify your email before logging in",
        });
      }

      const token = generateToken(user._id);

      return res.status(200).json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          profilePicture: user.profilePicture,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new AuthController();