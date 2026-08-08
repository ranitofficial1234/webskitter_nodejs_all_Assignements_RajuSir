const User = require("../models/userSchema");

class UserController {
  async getUsers(req, res) {
    try {
      const users = await User.find({ isDeleted: false });

      res.status(200).json({
        success: true,
        users,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getSingleUser(req, res) {
    try {
      const user = await User.findById(req.params.id);

      res.status(200).json({
        success: true,
        user,
      });
    } catch (error) {
      return res.status(501).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateUser(req, res) {
    try {
  
      const { name, email } = req.body;
  
      const user = await User.findByIdAndUpdate(
        req.params.id,
        { name, email },
        { new: true }
      );
  
      res.status(200).json({
        success: true,
        user,
      });
  
    } catch (error) {
  
      return res.status(502).json({
        success: false,
        message: error.message,
      });
  
    }
  }

  async deleteUser(req,res){
    try {
        const user=User.findOneAndDelete(req.params.id,{
            isDeleted:true
        })
        res.status(200).json({
            success:true,
            message:'user soft deleted'
        })
    } catch (error) {
        return res.status(503).json({
          success: false,
          message: error.message,
        });
      }
  }
}
module.exports=new UserController()