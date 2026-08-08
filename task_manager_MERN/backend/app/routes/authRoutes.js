const express=require('express')
const router=express.Router()
const authController=require('../controllers/authController')
const authMidlleware=require('../middlewares/authMIddleware')
const roleMiddleware=require('../middlewares/roleMidlleware')

router.post('/register',authController.register)
router.post('/login',authController.login)
router.post('/logout',authMidlleware,authController.logout)
router.put('/updateRole',roleMiddleware,authController.updateRole)

module.exports=router