const User = require("../models/userSchema");

class UserController {
  // 1️⃣ GET USER PROFILE
  async getUserProfile(req, res) {
    try {
      const userId = req.params.id;

      const user = await User.findById(userId).select("-password");

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      return res.status(200).json({
        success: true,
        data: user,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // 2️⃣ UPDATE USER PROFILE (name, email, phone)
  async updateUserProfile(req, res) {
    try {
      const userId = req.params.id;

      const { name, email, phone, password, image } = req.body;

      const updatedUser = await User.findByIdAndUpdate(
        userId,
        { name, email, phone, password, image },
        { new: true }
      ).select("-password");

      if (!updatedUser) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        data: updatedUser,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // 3️⃣ UPDATE PROFILE IMAGE (Cloudinary)
  async updateProfileImage(req, res) {
    try {
      const userId = req.params.id;

      const user = await User.findById(userId);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      // Cloudinary gives image URL in req.file.path
      user.image = req.file.path;

      await user.save();

      return res.status(200).json({
        success: true,
        message: "Profile image updated successfully",
        data: user,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new UserController();
