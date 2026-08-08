const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderController");
const protect = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");

router.post("/", protect, orderController.placeOrder);
router.get("/history", protect, orderController.getOrderHistory);
router.get("/", protect, authorize("admin"), orderController.getAllOrders);
router.get("/:id", protect, orderController.getOrderById);
router.put("/:id/cancel", protect, orderController.cancelOrder);
router.put(
  "/:id/status",
  protect,
  authorize("admin"),
  orderController.updateOrderStatus
);

module.exports = router;
