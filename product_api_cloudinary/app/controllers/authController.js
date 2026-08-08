const User=require('../models/userSchema')
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken"); 

class Authcontroller{
  async register(req, res) {
    try {
      const { name, email, phone, password, image } = req.body;
  
      if (!name || !email || !phone || !password || !image) {
        return res.status(400).json({
          success: false,
          message: "All fields are required",
        });
      }
  
      const existUser = await User.findOne({ email });
      if (existUser) {
        return res.status(400).json({
          success: false,
          message: "User already exist",
        });
      }
  
      const salt = await bcrypt.genSalt(10);
      const hashPassword = await bcrypt.hash(password, salt);
  
      const userdata = new User({
        name,
        email,
        phone,
        image,
        password: hashPassword,
      });
  
      const result = await userdata.save();
  
      const accessToken = jwt.sign(
        { id: result._id },
        process.env.JWT_SECRECT,
        { expiresIn: "15m" }
      );
  
      const refreshToken = jwt.sign(
        { id: result._id },
        process.env.REFRESH_TOKEN_SECRECT,
        { expiresIn: "7d" }
      );
  
      result.refreshToken = refreshToken;
      await result.save();
  
      return res.status(201).json({
        success: true,
        message: "User created successfully",
        data: {
          id: result._id,
          name: result.name,
          email: result.email,
          phone: result.phone,
        },
        accessToken,
        refreshToken,
      });
  
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
    async login(req,res){
        try{
          const {email,password}=req.body
          if(!email || !password){
            return res.status(400).json({
              success: false,
              message: "All fields are required",
            });
          }
    
          const existingUser=await User.findOne({email})
          if(!existingUser){
           return res.status(400).json({
            success: false,
            message: "User not found",
           })
          }
    
          const isMatch=await bcrypt.compare(password,existingUser.password)
          if(!isMatch){
            return res.status(400).json({
              success: false,
              message: "Invalid credentials",
            });
          }
        
        const accessToken = jwt.sign(
            { id: existingUser._id },
            process.env.JWT_SECRECT,
            { expiresIn: "15m" }
        );
    
        
        const refreshToken = jwt.sign(
            { id: existingUser._id },
            process.env.REFRESH_TOKEN_SECRECT,
            { expiresIn: "7d" }
        );
        
          // const token= jwt.sign({
          //   id:existingUser._id,
          //   name:existingUser.name,
          //   email:existingUser.email,
          //   phone:existingUser.phone
          // },process.env.JWT_SECRECT,{expiresIn:"1d"})
        existingUser.refreshToken = refreshToken;
    await existingUser.save();
    
          return res.status(200).json({
            success: true,
            message: "User logged in successfully",
            data: {
              id: existingUser._id,
              name: existingUser.name,
              email: existingUser.email,
              phone: existingUser.phone,
            },
            accessToken,
            refreshToken,
            // token: token
          });
    
        }catch(error){
           return res.status(500).json({
            success: false,
            message: error.message,
          });
        }
      }
      async dashboard(req,res){
        try{
          return res.status(200).json({
            success: true,
            message: "welcome User dashboard",
            dsat: req.user
          });
        }catch(error){
           return res.status(500).json({
            success: false,
            message: error.message,
          });
        }
      }
    
}


module.exports = new Authcontroller();