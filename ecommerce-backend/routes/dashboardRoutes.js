const express = require("express");
const router = express.Router();

const dashboardController = require("../controllers/dashboardController");
const protect = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");

router.get(
  "/",
  protect,
  authorize("admin"),
  dashboardController.getDashboardData
);
router.get(
  "/users",
  protect,
  authorize("admin"),
  dashboardController.getAllUsers
);
router.put(
  "/users/:id/block",
  protect,
  authorize("admin"),
  dashboardController.blockUser
);

module.exports = router;
