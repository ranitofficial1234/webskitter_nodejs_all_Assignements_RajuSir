const User=require('../models/userSchema')
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

class AuthController {
  
  
    async register(req, res) {
      try {
        const { name, email, password, role } = req.body;
  
        const hashedPassword = await bcrypt.hash(password, 10);
  
        const user = await User.create({
          name,
          email,
          password: hashedPassword,
          role
        });
  
        return res.status(201).json({
          success: true,
          message: "User registered",
          data: user
        });
  
      } catch (err) {
        return res.status(500).json({
          success: false,
          message: err.message
        });
      }
    }
  
   
    async login(req, res) {
      try {
        const { email, password } = req.body;
  
        const user = await User.findOne({ email });
        if (!user) {
          return res.status(404).json({
            success: false,
            message: "User not found"
          });
        }
  
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
          return res.status(400).json({
            success: false,
            message: "Invalid password"
          });
        }
  
        const token = jwt.sign(
          { id: user._id, role: user.role },
          process.env.JWT_SECRECT,
          { expiresIn: "1d" }
        );
  
        return res.json({
          success: true,
          message: "Login successful",
          token
        });
  
      } catch (err) {
        return res.status(500).json({
          success: false,
          message: err.message
        });
      }
    }
  }
  
  module.exports = new AuthController();