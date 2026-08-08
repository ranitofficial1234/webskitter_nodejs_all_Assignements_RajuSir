const Product = require("../models/productSchema");

class ProductController {
  async createProduct(req, res) {
    try {
      const product = await Product.create(req.body);

      return res.status(201).json({
        success: true,
        message: "Product created successfully",
        product,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async getAllProducts(req, res) {
    try {
      const { category, price, brand, sort } = req.query;

      let filter = { isDeleted: false };

      if (category) filter.category = category;
      if (brand) filter.brand = brand;

      if (price) {
        filter.price = { $lte: price };
      }

      let sortOption = {};

      if (sort === "price_asc") sortOption.price = 1;
      if (sort === "price_desc") sortOption.price = -1;
      if (sort === "newest") sortOption.createdAt = -1;
      if (sort === "rating") sortOption["ratings.average"] = -1;

      const products = await Product.find(filter).sort(sortOption);

      return res.status(200).json({
        success: true,
        message: "Products fetched successfully",
        count: products.length,
        products,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async getProductById(req, res) {
    try {
      const { id } = req.params;

      const product = await Product.findOne({
        _id: id,
        isDeleted: false,
      });

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "ProductBYid fetched successfully",
        product,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async updateProduct(req, res) {
    try {
      const { id } = req.params;

      const product = await Product.findOneAndUpdate(
        { _id: id, isDeleted: false },
        req.body,
        { new: true }
      );

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Product updated successfully",
        product,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async deleteProduct(req, res) {
    try {
      const { id } = req.params;

      const product = await Product.findOneAndUpdate(
        { _id: id },
        { isDeleted: true },
        { new: true }
      );

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Product deleted (soft delete) successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports=new ProductController()
