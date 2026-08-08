const bcrypt = require('bcryptjs');
const Admin = require('../models/admin');
const User = require('../models/User');

class AuthController {
  showLogin(req, res) {
    res.render('auth/login', { error: null });
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      let account = await Admin.findOne({ email }).populate('role');
      let accountType = 'admin';

      if (!account) {
        account = await User.findOne({ email }).populate('role');
        accountType = 'user';
      }

      if (!account) {
        return res.render('auth/login', { error: 'Invalid email or password.' });
      }

      if (accountType === 'user' && !account.isActive) {
        return res.render('auth/login', {
          error: 'Your account has been deactivated. Please contact the Super Admin.'
        });
      }

      const isMatch = await bcrypt.compare(password, account.password);
      if (!isMatch) {
        return res.render('auth/login', { error: 'Invalid email or password.' });
      }

      req.session.user = {
        id: account._id,
        name: account.name,
        email: account.email,
        roleName: account.role.name,
        accountType
      };

      res.redirect('/dashboard');
    } catch (err) {
      res.render('auth/login', { error: 'Something went wrong. Please try again.' });
    }
  }

  logout(req, res) {
    req.session.destroy(() => {
      res.redirect('/login');
    });
  }
}

module.exports = new AuthController();
