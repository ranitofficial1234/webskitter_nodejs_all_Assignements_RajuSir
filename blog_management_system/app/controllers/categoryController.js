const Category = require("../models/categorySchema");

class CategoryController {
  createCategory = async (req, res) => {
    try {
      const { categoryName } = req.body;

      if (!categoryName) {
        return res.status(400).json({
          success: false,
          message: "Category name is required",
        });
      }

      const existing = await Category.findOne({ categoryName });
      if (existing) {
        return res.status(409).json({
          success: false,
          message: "Category already exists",
        });
      }

      const category = await Category.create({
        categoryName,
        createdBy: req.user._id, 
      });

      return res.status(201).json({
        success: true,
        message: "Category created successfully",
        data: category,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while creating category",
        error: error.message,
      });
    }
  };

  getAllCategories = async (req, res) => {
    try {
      const categories = await Category.find().sort({ createdAt: -1 });

      return res.status(200).json({
        success: true,
        count: categories.length,
        data: categories,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching categories",
        error: error.message,
      });
    }
  };
}

module.exports = new CategoryController();