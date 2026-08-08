const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const Coupon = require("../models/Coupon");
const sendEmail = require("../utils/sendEmail");

class OrderController {
  // @route POST /api/orders
  async placeOrder(req, res) {
    try {
      const { shippingAddress, billingAddress, paymentMethod } = req.body;

      const cart = await Cart.findOne({ user: req.user._id }).populate(
        "items.product"
      );

      if (!cart || cart.items.length === 0) {
        return res.status(400).json({
          success: false,
          message: "cart is empty",
        });
      }

      // build order items and reduce stock
      const orderItems = [];

      for (let item of cart.items) {
        const product = await Product.findById(item.product._id);

        if (!product || product.quantity < item.quantity) {
          return res.status(400).json({
            success: false,
            message: `product ${item.product.name} is out of stock`,
          });
        }

        orderItems.push({
          product: product._id,
          name: product.name,
          image: product.thumbnail,
          price: item.price,
          quantity: item.quantity,
        });

        // reduce stock quantity
        product.quantity = product.quantity - item.quantity;

        // update stock status automatically
        if (product.quantity === 0) {
          product.stockStatus = "out-of-stock";
        } else if (product.quantity <= 5) {
          product.stockStatus = "low-stock";
        } else {
          product.stockStatus = "in-stock";
        }

        await product.save();
      }

      const order = await Order.create({
        user: req.user._id,
        items: orderItems,
        shippingAddress,
        billingAddress: billingAddress || shippingAddress,
        paymentMethod: paymentMethod || "cod",
        itemsPrice: cart.subTotal,
        taxPrice: cart.tax,
        shippingPrice: cart.shippingCharge,
        discountPrice: cart.discount,
        totalAmount: cart.totalPrice,
        coupon: cart.coupon,
        statusHistory: [{ status: "pending" }],
      });

      // increase coupon used count
      if (cart.coupon) {
        await Coupon.findByIdAndUpdate(cart.coupon, {
          $inc: { usedCount: 1 },
        });
      }

      // clear cart after order placed
      cart.items = [];
      cart.coupon = null;
      cart.discount = 0;
      cart.subTotal = 0;
      cart.tax = 0;
      cart.shippingCharge = 0;
      cart.totalPrice = 0;
      await cart.save();

      // send order confirmation email, dont block order if it fails
      try {
        await sendEmail({
          email: req.user.email,
          subject: "Order Confirmation",
          html: `<p>Hello ${req.user.name}, your order ${order._id} has been placed successfully. Total amount: ${order.totalAmount}</p>`,
        });
      } catch (emailError) {
        console.log("order email not sent", emailError.message);
      }

      return res.status(201).json({
        success: true,
        message: "order placed successfully",
        data: order,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while placing order",
        error: error.message,
      });
    }
  }

  // @route PUT /api/orders/:id/cancel
  async cancelOrder(req, res) {
    try {
      const order = await Order.findById(req.params.id);

      if (!order) {
        return res.status(404).json({
          success: false,
          message: "order not found",
        });
      }

      if (order.user.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          success: false,
          message: "you are not allowed to cancel this order",
        });
      }

      if (order.orderStatus !== "pending") {
        return res.status(400).json({
          success: false,
          message: "order cannot be cancelled at this stage",
        });
      }

      order.orderStatus = "cancelled";
      order.statusHistory.push({ status: "cancelled" });

      // restock the products back
      for (let item of order.items) {
        const product = await Product.findById(item.product);
        if (product) {
          product.quantity += item.quantity;
          if (product.quantity > 5) {
            product.stockStatus = "in-stock";
          } else if (product.quantity > 0) {
            product.stockStatus = "low-stock";
          }
          await product.save();
        }
      }

      await order.save();

      return res.status(200).json({
        success: true,
        message: "order cancelled successfully",
        data: order,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while cancelling order",
        error: error.message,
      });
    }
  }

  // @route GET /api/orders/history
  async getOrderHistory(req, res) {
    try {
      const orders = await Order.find({ user: req.user._id }).sort({
        createdAt: -1,
      });

      return res.status(200).json({
        success: true,
        count: orders.length,
        data: orders,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching order history",
        error: error.message,
      });
    }
  }

  // @route GET /api/orders/:id
  async getOrderById(req, res) {
    try {
      const order = await Order.findById(req.params.id).populate(
        "user",
        "name email"
      );

      if (!order) {
        return res.status(404).json({
          success: false,
          message: "order not found",
        });
      }

      // only owner or admin can see this order
      if (
        order.user._id.toString() !== req.user._id.toString() &&
        req.user.role !== "admin"
      ) {
        return res.status(403).json({
          success: false,
          message: "you are not allowed to view this order",
        });
      }

      return res.status(200).json({
        success: true,
        data: order,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching order",
        error: error.message,
      });
    }
  }

  // @route GET /api/orders  (admin - get all orders)
  async getAllOrders(req, res) {
    try {
      const { page, limit, status } = req.query;

      let query = {};
      if (status) query.orderStatus = status;

      const pageNumber = Number(page) || 1;
      const pageLimit = Number(limit) || 10;
      const skip = (pageNumber - 1) * pageLimit;

      const orders = await Order.find(query)
        .populate("user", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(pageLimit);

      const total = await Order.countDocuments(query);

      return res.status(200).json({
        success: true,
        count: orders.length,
        total: total,
        page: pageNumber,
        totalPages: Math.ceil(total / pageLimit),
        data: orders,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching all orders",
        error: error.message,
      });
    }
  }

  // @route PUT /api/orders/:id/status (admin)
  async updateOrderStatus(req, res) {
    try {
      const { status } = req.body;

      const allowedStatus = [
        "pending",
        "confirmed",
        "packed",
        "shipped",
        "out-for-delivery",
        "delivered",
        "cancelled",
      ];

      if (!allowedStatus.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "invalid order status",
        });
      }

      const order = await Order.findById(req.params.id);

      if (!order) {
        return res.status(404).json({
          success: false,
          message: "order not found",
        });
      }

      order.orderStatus = status;
      order.statusHistory.push({ status: status });

      if (status === "delivered") {
        order.paymentStatus = "paid";
      }

      await order.save();

      return res.status(200).json({
        success: true,
        message: "order status updated successfully",
        data: order,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while updating order status",
        error: error.message,
      });
    }
  }
}

module.exports = new OrderController();
