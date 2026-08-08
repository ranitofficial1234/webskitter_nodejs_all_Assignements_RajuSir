const Wishlist = require("../models/Wishlist");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

class WishlistController {
  // @route POST /api/wishlist
  async addToWishlist(req, res) {
    try {
      const { productId } = req.body;

      const product = await Product.findById(productId);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "product not found",
        });
      }

      let wishlist = await Wishlist.findOne({ user: req.user._id });

      if (!wishlist) {
        wishlist = await Wishlist.create({
          user: req.user._id,
          products: [productId],
        });
      } else {
        if (wishlist.products.includes(productId)) {
          return res.status(400).json({
            success: false,
            message: "product already in wishlist",
          });
        }
        wishlist.products.push(productId);
        await wishlist.save();
      }

      return res.status(200).json({
        success: true,
        message: "product added to wishlist",
        data: wishlist,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while adding to wishlist",
        error: error.message,
      });
    }
  }

  // @route DELETE /api/wishlist/:productId
  async removeFromWishlist(req, res) {
    try {
      const wishlist = await Wishlist.findOne({ user: req.user._id });

      if (!wishlist) {
        return res.status(404).json({
          success: false,
          message: "wishlist not found",
        });
      }

      wishlist.products = wishlist.products.filter(
        (p) => p.toString() !== req.params.productId
      );

      await wishlist.save();

      return res.status(200).json({
        success: true,
        message: "product removed from wishlist",
        data: wishlist,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while removing from wishlist",
        error: error.message,
      });
    }
  }

  // @route GET /api/wishlist
  async getWishlist(req, res) {
    try {
      const wishlist = await Wishlist.findOne({
        user: req.user._id,
      }).populate("products");

      if (!wishlist) {
        return res.status(200).json({
          success: true,
          data: { products: [] },
        });
      }

      return res.status(200).json({
        success: true,
        data: wishlist,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching wishlist",
        error: error.message,
      });
    }
  }

  // @route POST /api/wishlist/move-to-cart/:productId
  async moveToCart(req, res) {
    try {
      const productId = req.params.productId;

      const product = await Product.findById(productId);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "product not found",
        });
      }

      // remove from wishlist
      const wishlist = await Wishlist.findOne({ user: req.user._id });
      if (wishlist) {
        wishlist.products = wishlist.products.filter(
          (p) => p.toString() !== productId
        );
        await wishlist.save();
      }

      // add to cart
      let cart = await Cart.findOne({ user: req.user._id });

      if (!cart) {
        cart = await Cart.create({
          user: req.user._id,
          items: [
            {
              product: productId,
              quantity: 1,
              price: product.discountPrice || product.price,
            },
          ],
        });
      } else {
        const existingItem = cart.items.find(
          (item) => item.product.toString() === productId
        );

        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cart.items.push({
            product: productId,
            quantity: 1,
            price: product.discountPrice || product.price,
          });
        }

        await cart.save();
      }

      return res.status(200).json({
        success: true,
        message: "product moved to cart successfully",
        data: cart,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while moving to cart",
        error: error.message,
      });
    }
  }
}

module.exports = new WishlistController();
