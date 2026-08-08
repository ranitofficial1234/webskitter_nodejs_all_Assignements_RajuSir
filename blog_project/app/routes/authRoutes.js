const express= require('express')
const router= express.Router()
const AuthController = require('../controller/authController')

router.post('/api/register',AuthController.register)
router.post('/api/login',AuthController.login)

module.exports=router