const express=require('express')
const router=express.Router()
const upload=require('../config/multer')
const userController=require('../controllers/userController')

router.get('/api/profile/:id',userController.getUserProfile)
router.put('/api/update/:id',userController.updateUserProfile)
router.post('/api/updateImage/:id',upload("user_profiles").single('image'),userController.updateProfileImage)

module.exports=router