const express= require('express')
const Authcontroller=require('../controllers/authController')
const router=express.Router()
const AuthCheck=require('../middleware/auth')
const AdminAuthCheck=require('../middleware/adminAuthCheck')
const AdminAuthController = require('../controllers/adminAuthController')


router.post('/api/auth/register',Authcontroller.register)
router.post('/api/auth/login', Authcontroller.login)
router.get('/api/auth/dashboard',AuthCheck, Authcontroller.dashboard)


//admin auth
router.post('/api/admin/login',AdminAuthController.adminLogin)
router.get('/api/admin/dashboard',AdminAuthCheck,AdminAuthController.adminDashboard)


module.exports=router