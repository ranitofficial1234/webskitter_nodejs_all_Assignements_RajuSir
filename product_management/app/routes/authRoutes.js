const express=require('express')
const router=express.Router()
const AuthController=require('../controllers/authController')

router.get("/login", (req, res) => {
    res.render("auth/login");
  });
  
  router.get("/register", (req, res) => {
    res.render("auth/register");
  });
  
  router.post("/register", AuthController.register);
  router.post("/login", AuthController.login);
  router.get("/logout", AuthController.logout);
  
  module.exports = router;