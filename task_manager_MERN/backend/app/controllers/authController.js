const User = require("../models/userSchema");
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/genrateToken");

const bcrypt = require("bcryptjs");

class AuthController {

  async register(req, res) {
    try {

      const { name, email, password, role } = req.body;

      const userExist = await User.findOne({ email });

      if (userExist) {
        return res.status(400).json({
          success: false,
          message: "User already exists",
        });
      }

      // hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role:"employee",
      });

      res.status(201).json({
        success: true,
        message: "Registration Successful",
        user,
      });

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message,
      });

    }
  }

  async updateRole(req, res) {
    try {
  
      const { userId, role } = req.body;
  
      // valid roles
      const validRoles = ["admin", "manager", "employee"];
  
      if (!validRoles.includes(role)) {
        return res.status(400).json({
          success: false,
          message: "Invalid role",
        });
      }
  
      const user = await User.findById(userId);
  
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }
  
      user.role = role;
  
      await user.save();
  
      res.status(200).json({
        success: true,
        message: `Role updated to ${role}`,
        user,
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

      const user = await User.findOne({ email });

      if (!user) {
        return res.status(400).json({
          success: false,
          message: "Invalid Credentials",
        });
      }

      // compare password
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({
          success: false,
          message: "Invalid Credentials",
        });
      }

      const accessToken = generateAccessToken(user);
      const refreshToken = generateRefreshToken(user);

      user.refreshToken = refreshToken;

      await user.save();

      res.status(200).json({
        success: true,
        accessToken,
        refreshToken,
        user,
      });

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: error.message,
      });

    }
  }

  async logout(req, res) {
    try {

      const user = await User.findById(req.user._id);

      user.refreshToken = null;

      await user.save();

      res.status(200).json({
        success: true,
        message: "Logout Successful",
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