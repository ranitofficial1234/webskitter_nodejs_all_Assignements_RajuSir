const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const User = require("../models/userSchema");
const emailService = require("../utils/emailService");

class AuthController {
  generateToken(userId) {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE,
    });
  }

  async signup(req, res) {
    try {
      const { name, email, password, phone } = req.body;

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
          message: "Email already registered",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const verificationToken = crypto.randomBytes(32).toString("hex");
      const verificationTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        phone,
        verificationToken,
        verificationTokenExpiry,
      });

      try {
        await emailService.sendVerificationEmail(email, name, verificationToken);
      } catch (emailError) {
        console.log("⚠️ Could not send email (ok for local testing):", emailError.message);
      }

      res.status(201).json({
        success: true,
        message: "Signup successful. Please verify your email.",
        data: {
          id: user._id,
          name: user.name,
          email: user.email,
          verificationToken
        },
        
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
  async verifyEmail(req, res) {
    try {
      const { token } = req.params;

      const user = await User.findOne({
        verificationToken: token,
        verificationTokenExpiry: { $gt: new Date() }, // must not be expired
      });

      if (!user) {
        return res.status(400).json({
          success: false,
          message: "Invalid or expired verification token",
        });
      }

      user.isVerified = true;
      user.verificationToken = undefined;
      user.verificationTokenExpiry = undefined;
      await user.save();

      res.status(200).json({
        success: true,
        message: "Email verified successfully. You can now login.",
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  login = async (req, res) => {
    try {
      const { email, password } = req.body;
 
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Email and password are required",
        });
      }
 
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({ success: false, message: "Invalid email or password" });
      }
 
      if (!user.isVerified) {
        return res.status(401).json({
          success: false,
          message: "Please verify your email before logging in",
        });
      }
 
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: "Invalid email or password" });
      }
 
      const token = this.generateToken(user._id);
 
      res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
          token,
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            profilePicture: user.profilePicture,
          },
        },
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };
}

module.exports = new AuthController();