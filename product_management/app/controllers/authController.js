const User = require("../models/userSchema");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/tokenSetup");

class AuthController {
  async register(req, res) {
    try {
      const { name, email, password, confirmPassword } = req.body;

      if (password !== confirmPassword) {
        return res.send("Passwords do not match");
      }

      const existingUser = await User.findOne({ email });

      if (existingUser) {
        return res.send("User already exists");
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      await User.create({
        name,
        email,
        password: hashedPassword,
      });

      res.redirect("/login");
    } catch (error) {
      console.log(error);
    }
  }

  async login(req, res) {
    try {
  
      const { email, password } = req.body;
  
      console.log(req.body);
  
      const user = await User.findOne({ email });
  
      if (!user) {
        return res.send("User Not Found");
      }
  
      const match = await bcrypt.compare(password, user.password);
  
      if (!match) {
        return res.send("Wrong Password");
      }
  
      const token = generateToken(user);
  
      console.log(token);
  
      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
      });
  
      console.log("Cookie Set");
      console.log(user.role)
  
      if (user.role === "admin") {
        return res.redirect("/admin/dashboard");
      }
  
      return res.redirect("/products");
  
    } catch (error) {
      console.log(error);
    }
  }

  async logout(req, res) {
    res.clearCookie("token");

    res.redirect("/login");
  }
}

module.exports = new AuthController();
