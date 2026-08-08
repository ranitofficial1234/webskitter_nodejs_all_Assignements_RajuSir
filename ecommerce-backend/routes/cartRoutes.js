const express = require("express");
const router = express.Router();

const cartController = require("../controllers/cartController");
const protect = require("../middlewares/authMiddleware");

router.post("/", protect, cartController.addToCart);
router.get("/", protect, cartController.getCart);
router.put("/:productId", protect, cartController.updateCartQuantity);
router.delete("/:productId", protect, cartController.removeFromCart);
router.post("/apply-coupon", protect, cartController.applyCoupon);
router.delete("/remove-coupon", protect, cartController.removeCoupon);
router.delete("/", protect, cartController.clearCart);

module.exports = router;
