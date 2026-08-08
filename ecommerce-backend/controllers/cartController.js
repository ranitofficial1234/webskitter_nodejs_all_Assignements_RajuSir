const Cart = require("../models/Cart");
const Product = require("../models/Product");
const Coupon = require("../models/Coupon");

// simple helper to recalculate cart totals
// not exported, just used inside this file
const recalculateCart = (cart) => {
  let subTotal = 0;

  cart.items.forEach((item) => {
    subTotal += item.price * item.quantity;
  });

  const tax = Math.round(subTotal * 0.05); // flat 5% tax, beginner logic
  const shippingCharge = subTotal > 500 ? 0 : 50; // free shipping above 500

  let discount = cart.discount || 0;

  cart.subTotal = subTotal;
  cart.tax = tax;
  cart.shippingCharge = shippingCharge;
  cart.totalPrice = subTotal + tax + shippingCharge - discount;

  return cart;
};

class CartController {
  // @route POST /api/cart
  async addToCart(req, res) {
    try {
      const { productId, quantity } = req.body;

      const product = await Product.findById(productId);

      if (!product || product.isDeleted) {
        return res.status(404).json({
          success: false,
          message: "product not found",
        });
      }

      const qty = quantity ? Number(quantity) : 1;

      let cart = await Cart.findOne({ user: req.user._id });

      if (!cart) {
        cart = new Cart({
          user: req.user._id,
          items: [
            {
              product: productId,
              quantity: qty,
              price: product.discountPrice || product.price,
            },
          ],
        });
      } else {
        const existingItem = cart.items.find(
          (item) => item.product.toString() === productId
        );

        if (existingItem) {
          existingItem.quantity += qty;
        } else {
          cart.items.push({
            product: productId,
            quantity: qty,
            price: product.discountPrice || product.price,
          });
        }
      }

      recalculateCart(cart);
      await cart.save();

      return res.status(200).json({
        success: true,
        message: "product added to cart",
        data: cart,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while adding to cart",
        error: error.message,
      });
    }
  }

  // @route DELETE /api/cart/:productId
  async removeFromCart(req, res) {
    try {
      const cart = await Cart.findOne({ user: req.user._id });

      if (!cart) {
        return res.status(404).json({
          success: false,
          message: "cart not found",
        });
      }

      cart.items = cart.items.filter(
        (item) => item.product.toString() !== req.params.productId
      );

      recalculateCart(cart);
      await cart.save();

      return res.status(200).json({
        success: true,
        message: "product removed from cart",
        data: cart,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while removing from cart",
        error: error.message,
      });
    }
  }

  // @route PUT /api/cart/:productId
  async updateCartQuantity(req, res) {
    try {
      const { quantity } = req.body;

      const cart = await Cart.findOne({ user: req.user._id });

      if (!cart) {
        return res.status(404).json({
          success: false,
          message: "cart not found",
        });
      }

      const item = cart.items.find(
        (item) => item.product.toString() === req.params.productId
      );

      if (!item) {
        return res.status(404).json({
          success: false,
          message: "product not found in cart",
        });
      }

      if (Number(quantity) <= 0) {
        cart.items = cart.items.filter(
          (i) => i.product.toString() !== req.params.productId
        );
      } else {
        item.quantity = Number(quantity);
      }

      recalculateCart(cart);
      await cart.save();

      return res.status(200).json({
        success: true,
        message: "cart quantity updated",
        data: cart,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while updating cart quantity",
        error: error.message,
      });
    }
  }

  // @route GET /api/cart
  async getCart(req, res) {
    try {
      const cart = await Cart.findOne({ user: req.user._id }).populate(
        "items.product",
        "name thumbnail price discountPrice stockStatus"
      );

      if (!cart) {
        return res.status(200).json({
          success: true,
          data: { items: [], totalPrice: 0 },
        });
      }

      return res.status(200).json({
        success: true,
        data: cart,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching cart",
        error: error.message,
      });
    }
  }

  // @route POST /api/cart/apply-coupon
  async applyCoupon(req, res) {
    try {
      const { code } = req.body;

      const cart = await Cart.findOne({ user: req.user._id });

      if (!cart) {
        return res.status(404).json({
          success: false,
          message: "cart not found",
        });
      }

      const coupon = await Coupon.findOne({
        code: code.toUpperCase(),
        isActive: true,
      });

      if (!coupon) {
        return res.status(404).json({
          success: false,
          message: "coupon not found or inactive",
        });
      }

      if (coupon.expiryDate < Date.now()) {
        return res.status(400).json({
          success: false,
          message: "coupon has expired",
        });
      }

      if (coupon.usedCount >= coupon.maxUses) {
        return res.status(400).json({
          success: false,
          message: "coupon usage limit reached",
        });
      }

      if (cart.subTotal < coupon.minAmount) {
        return res.status(400).json({
          success: false,
          message: `minimum cart amount should be ${coupon.minAmount} to use this coupon`,
        });
      }

      let discountAmount = 0;
      if (coupon.discountType === "percentage") {
        discountAmount = (cart.subTotal * coupon.discount) / 100;
      } else {
        discountAmount = coupon.discount;
      }

      cart.coupon = coupon._id;
      cart.discount = Math.round(discountAmount);

      recalculateCart(cart);
      await cart.save();

      return res.status(200).json({
        success: true,
        message: "coupon applied successfully",
        data: cart,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while applying coupon",
        error: error.message,
      });
    }
  }

  // @route DELETE /api/cart/remove-coupon
  async removeCoupon(req, res) {
    try {
      const cart = await Cart.findOne({ user: req.user._id });

      if (!cart) {
        return res.status(404).json({
          success: false,
          message: "cart not found",
        });
      }

      cart.coupon = null;
      cart.discount = 0;

      recalculateCart(cart);
      await cart.save();

      return res.status(200).json({
        success: true,
        message: "coupon removed successfully",
        data: cart,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while removing coupon",
        error: error.message,
      });
    }
  }

  // @route DELETE /api/cart
  async clearCart(req, res) {
    try {
      const cart = await Cart.findOne({ user: req.user._id });

      if (!cart) {
        return res.status(404).json({
          success: false,
          message: "cart not found",
        });
      }

      cart.items = [];
      cart.coupon = null;
      cart.discount = 0;

      recalculateCart(cart);
      await cart.save();

      return res.status(200).json({
        success: true,
        message: "cart cleared successfully",
        data: cart,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while clearing cart",
        error: error.message,
      });
    }
  }
}

module.exports = new CartController();
