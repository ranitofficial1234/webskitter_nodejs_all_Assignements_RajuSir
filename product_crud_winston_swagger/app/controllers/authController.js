const jwt = require('jsonwebtoken');
const User = require('../models/userSchema');
const ApiError = require('../utils/apiError');
const logger = require('../config/logger');

class AuthController {
  static generateToken(userId) {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    });
  }

  async register(req, res, next) {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password) {
        throw new ApiError(400, 'Name, email and password are required');
      }

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        throw new ApiError(409, 'A user with this email already exists');
      }

      const user = await User.create({ name, email, password, role });
      const token = AuthController.generateToken(user._id);

      logger.info(`New user registered: ${user.email}`);

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          user: { id: user._id, name: user.name, email: user.email, role: user.role },
          token,
        },
      });
    } catch (err) {
      next(err);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        throw new ApiError(400, 'Email and password are required');
      }

      const user = await User.findOne({ email }).select('+password');
      if (!user || !(await user.comparePassword(password))) {
        throw new ApiError(401, 'Invalid email or password');
      }

      const token = AuthController.generateToken(user._id);

      logger.info(`User logged in: ${user.email}`);

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          user: { id: user._id, name: user.name, email: user.email, role: user.role },
          token,
        },
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new AuthController();
