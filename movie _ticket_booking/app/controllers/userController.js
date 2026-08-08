const User=require('../models/userSchema')

class UserController{
    async updateUser(req,res) {
try {
   const id=req.params.id
   const user=await User.findByIdAndUpdate(id,req.body,{
   returnDocument: 'after'
   }) 
   return res.status(201).json({
    success: true,
    message: "user updated successfully",
    user: user,
  });
} catch (error) {
    return res.status(500).json({
        success: false,
        message: error.message,
      })
}        
    }
}

module.exports=new UserController()