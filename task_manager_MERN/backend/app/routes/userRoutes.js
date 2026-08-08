const express=require('express')
const router=express.Router()
const UserController=require('../controllers/userController')
const AuthMiddleware=require('../middlewares/authMIddleware')
const AuthorizeRoles=require('../middlewares/roleMidlleware')

router.get('/users',AuthMiddleware,AuthorizeRoles('admin'),UserController.getUsers)
router.get('/user/:id',AuthMiddleware,AuthorizeRoles('admin'),UserController.getSingleUser)
router.put('/update/:id',AuthMiddleware,AuthorizeRoles('admin'),UserController.updateUser)
router.delete('/:id',AuthMiddleware,AuthorizeRoles('admin'),UserController.deleteUser)

module.exports=router