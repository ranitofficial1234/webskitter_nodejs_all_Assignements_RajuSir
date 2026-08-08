const Review = require("../models/Review");
const Product = require("../models/Product");

// helper function to recalculate average rating of a product
const updateProductRating = async (productId) => {
  const reviews = await Review.find({ product: productId });

  const numReviews = reviews.length;

  let averageRating = 0;
  if (numReviews > 0) {
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    averageRating = total / numReviews;
  }

  await Product.findByIdAndUpdate(productId, {
    averageRating: averageRating.toFixed(1),
    numReviews: numReviews,
  });
};

class ReviewController {
  // @route POST /api/products/:productId/reviews
  async addReview(req, res) {
    try {
      const { rating, comment } = req.body;
      const productId = req.params.productId;

      const product = await Product.findById(productId);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "product not found",
        });
      }

      const alreadyReviewed = await Review.findOne({
        product: productId,
        user: req.user._id,
      });

      if (alreadyReviewed) {
        return res.status(400).json({
          success: false,
          message: "you have already reviewed this product",
        });
      }

      const review = await Review.create({
        user: req.user._id,
        product: productId,
        rating,
        comment,
      });

      await updateProductRating(productId);

      return res.status(201).json({
        success: true,
        message: "review added successfully",
        data: review,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while adding review",
        error: error.message,
      });
    }
  }

  // @route PUT /api/reviews/:id
  async updateReview(req, res) {
    try {
      const { rating, comment } = req.body;

      const review = await Review.findById(req.params.id);

      if (!review) {
        return res.status(404).json({
          success: false,
          message: "review not found",
        });
      }

      if (review.user.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          success: false,
          message: "you are not allowed to update this review",
        });
      }

      if (rating) review.rating = rating;
      if (comment !== undefined) review.comment = comment;

      await review.save();

      await updateProductRating(review.product);

      return res.status(200).json({
        success: true,
        message: "review updated successfully",
        data: review,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while updating review",
        error: error.message,
      });
    }
  }

  // @route DELETE /api/reviews/:id
  async deleteReview(req, res) {
    try {
      const review = await Review.findById(req.params.id);

      if (!review) {
        return res.status(404).json({
          success: false,
          message: "review not found",
        });
      }

      if (
        review.user.toString() !== req.user._id.toString() &&
        req.user.role !== "admin"
      ) {
        return res.status(403).json({
          success: false,
          message: "you are not allowed to delete this review",
        });
      }

      const productId = review.product;

      await Review.findByIdAndDelete(req.params.id);

      await updateProductRating(productId);

      return res.status(200).json({
        success: true,
        message: "review deleted successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while deleting review",
        error: error.message,
      });
    }
  }

  // @route GET /api/products/:productId/reviews
  async getProductReviews(req, res) {
    try {
      const reviews = await Review.find({
        product: req.params.productId,
      }).populate("user", "name profileImage");

      return res.status(200).json({
        success: true,
        count: reviews.length,
        data: reviews,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching reviews",
        error: error.message,
      });
    }
  }
}

module.exports = new ReviewController();
