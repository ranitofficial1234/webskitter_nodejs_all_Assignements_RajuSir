const crypto = require("crypto");
const Razorpay = require("razorpay");
const Order = require("../models/Order");

// creating razorpay instance
const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

class PaymentController {
  // @route POST /api/payments/razorpay/create
  async createRazorpayOrder(req, res) {
    try {
      const { amount } = req.body;

      if (!amount) {
        return res.status(400).json({
          success: false,
          message: "amount is required",
        });
      }

      const options = {
        amount: Number(amount) * 100, // razorpay needs amount in paise
        currency: "INR",
        receipt: `receipt_${Date.now()}`,
      };

      const razorpayOrder = await razorpayInstance.orders.create(options);

      return res.status(200).json({
        success: true,
        data: razorpayOrder,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while creating razorpay order",
        error: error.message,
      });
    }
  }

  // @route POST /api/payments/razorpay/verify
  async verifyRazorpayPayment(req, res) {
    try {
      const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        orderId,
      } = req.body;

      const generatedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

      if (generatedSignature !== razorpay_signature) {
        return res.status(400).json({
          success: false,
          message: "payment verification failed, signature mismatch",
        });
      }

      const order = await Order.findById(orderId);

      if (!order) {
        return res.status(404).json({
          success: false,
          message: "order not found",
        });
      }

      order.paymentStatus = "paid";
      order.paymentInfo = {
        id: razorpay_payment_id,
        status: "success",
      };
      order.orderStatus = "confirmed";
      order.statusHistory.push({ status: "confirmed" });

      await order.save();

      return res.status(200).json({
        success: true,
        message: "payment verified successfully",
        data: order,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while verifying payment",
        error: error.message,
      });
    }
  }

  // @route POST /api/payments/webhook
  async razorpayWebhook(req, res) {
    try {
      const webhookSecret = process.env.RAZORPAY_KEY_SECRET;

      const shasum = crypto.createHmac("sha256", webhookSecret);
      shasum.update(JSON.stringify(req.body));
      const digest = shasum.digest("hex");

      if (digest !== req.headers["x-razorpay-signature"]) {
        return res.status(400).json({
          success: false,
          message: "invalid webhook signature",
        });
      }

      console.log("webhook event received:", req.body.event);

      return res.status(200).json({
        success: true,
        message: "webhook processed",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong in webhook",
        error: error.message,
      });
    }
  }

  // @route POST /api/payments/refund
  async refundPayment(req, res) {
    try {
      const { paymentId, amount } = req.body;

      const refund = await razorpayInstance.payments.refund(paymentId, {
        amount: amount ? Number(amount) * 100 : undefined,
      });

      return res.status(200).json({
        success: true,
        message: "refund initiated successfully",
        data: refund,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while processing refund",
        error: error.message,
      });
    }
  }
}

module.exports = new PaymentController();
