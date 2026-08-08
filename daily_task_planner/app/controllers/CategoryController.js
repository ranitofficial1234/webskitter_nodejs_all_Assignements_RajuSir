const Category = require("../models/Category");

class CategoryController {
  async addCategory(req, res) {
    try {
      const { name, description } = req.body;

      if (!name) {
        return res.status(400).json({
          success: false,
          message: "Category name is required",
        });
      }

      const category = await Category.create({
        name,
        description,
        user: req.user._id,
      });

      return res.status(201).json({
        success: true,
        category,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async editCategory(req, res) {
    try {
      const category = await Category.findOne({
        _id: req.params.id,
        user: req.user._id,
      });

      if (!category) {
        return res.status(404).json({
          success: false,
          message: "Category not found",
        });
      }

      const { name, description } = req.body;

      if (name !== undefined) category.name = name;
      if (description !== undefined) category.description = description;

      const updatedCategory = await category.save();

      return res.status(200).json({
        success: true,
        category: updatedCategory,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteCategory(req, res) {
    try {
      const category = await Category.findOneAndDelete({
        _id: req.params.id,
        user: req.user._id,
      });

      if (!category) {
        return res.status(404).json({
          success: false,
          message: "Category not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Category deleted",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async listCategories(req, res) {
    try {
      const categories = await Category.find({
        user: req.user._id,
      }).sort({ name: 1 });

      return res.status(200).json({
        success: true,
        count: categories.length,
        categories,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new CategoryController();