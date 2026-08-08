const express = require("express");
const router = express.Router();

const paymentController = require("../controllers/paymentController");
const protect = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");

router.post(
  "/razorpay/create",
  protect,
  paymentController.createRazorpayOrder
);
router.post(
  "/razorpay/verify",
  protect,
  paymentController.verifyRazorpayPayment
);
router.post("/webhook", paymentController.razorpayWebhook);
router.post(
  "/refund",
  protect,
  authorize("admin"),
  paymentController.refundPayment
);

module.exports = router;
