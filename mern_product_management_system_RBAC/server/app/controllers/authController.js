const User = require("../models/userSchema");
const bcrypt = require("bcryptjs");
const BlockedToken = require("../models/blockedTokenSchema");
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/genrateToken");

class AuthController {
  async register(req, res) {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({
          message: "All fields are required",
        });
      }

      const existingUser = await User.findOne({ email });

      if (existingUser) {
        return res.status(400).json({
          message: "Email already registered",
        });
      }

      const salt = await bcrypt.genSalt(10);

      const hashPassword = await bcrypt.hash(password, salt);

      const user = await User.create({
        name,
        email,
        password: hashPassword,
        role: "user",
      });

      return res.status(201).json({
        message: "User registered successfully",

        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Registration error:", error.message);

      return res.status(500).json({
        message: "Server error during registration",
      });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          message: "Please provide email and password",
        });
      }

      const user = await User.findOne({ email });

      if (!user) {
        return res.status(401).json({
          message: "Invalid credentials",
        });
      }

      const isPasswordMatch = await bcrypt.compare(password, user.password);

      if (!isPasswordMatch) {
        return res.status(401).json({
          message: "Invalid credentials",
        });
      }

      const accessToken = generateAccessToken(user);

      const refreshToken = generateRefreshToken(user);

      return res.status(200).json({
        message: "Login successful",

        accessToken,
        refreshToken,

        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Login error:", error.message);

      return res.status(500).json({
        message: "Server error during login",
      });
    }
  }
  async logout(req, res) {
    try {
      const token = req.headers.authorization?.split(" ")[1];
  
      if (!token) {
        return res.status(401).json({ message: "No token provided" });
      }
  
      await BlockedToken.create({ token });
  
      return res.status(200).json({
        message: "Logged out successfully. Please delete your tokens on the client.",
      });
    } catch (error) {
      console.error("Logout error:", error.message);
      return res.status(500).json({ message: "Server error during logout" });
    }
  }
}

module.exports = new AuthController();
