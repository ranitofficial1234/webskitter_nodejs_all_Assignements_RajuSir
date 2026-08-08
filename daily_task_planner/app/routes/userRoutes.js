const express = require("express");
const router = express.Router();
const UserController = require("../controllers/UserController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/profile", UserController.getProfile);
router.put("/profile", UserController.updateProfile);

module.exports = router;
