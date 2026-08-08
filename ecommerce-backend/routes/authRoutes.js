const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const protect = require("../middlewares/authMiddleware");
const upload = require("../middlewares/upload");

router.post("/register", authController.register);
router.get("/verify-email/:token", authController.verifyEmail);
router.post("/login", authController.login);
router.post("/refresh-token", authController.refreshToken);
router.post("/logout", authController.logout);
router.post("/forgot-password", authController.forgotPassword);
router.post("/reset-password", authController.resetPassword);
router.put("/change-password", protect, authController.changePassword);
router.get("/profile", protect, authController.getProfile);
router.put(
  "/profile",
  protect,
  upload.single("profileImage"),
  authController.updateProfile
);

module.exports = router;
