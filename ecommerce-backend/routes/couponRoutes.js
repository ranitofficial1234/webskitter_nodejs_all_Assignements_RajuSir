const express = require("express");
const router = express.Router();

const couponController = require("../controllers/couponController");
const protect = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");

router.post("/", protect, authorize("admin"), couponController.createCoupon);
router.get("/", protect, authorize("admin"), couponController.getAllCoupons);
router.post("/validate", protect, couponController.validateCoupon);
router.get("/:id", protect, authorize("admin"), couponController.getCouponById);
router.put("/:id", protect, authorize("admin"), couponController.updateCoupon);
router.delete(
  "/:id",
  protect,
  authorize("admin"),
  couponController.deleteCoupon
);

module.exports = router;
