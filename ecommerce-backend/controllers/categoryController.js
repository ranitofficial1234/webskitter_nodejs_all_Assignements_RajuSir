const slugify = require("slugify");
const Category = require("../models/Category");

class CategoryController {
  // @route POST /api/categories
  async createCategory(req, res) {
    try {
      const { name, description } = req.body;

      if (!name) {
        return res.status(400).json({
          success: false,
          message: "category name is required",
        });
      }

      const slug = slugify(name, { lower: true });

      const existing = await Category.findOne({ slug: slug });

      if (existing) {
        return res.status(400).json({
          success: false,
          message: "category already exists",
        });
      }

      const category = await Category.create({
        name,
        slug,
        description,
        image: req.file ? req.file.path : "",
      });

      return res.status(201).json({
        success: true,
        message: "category created successfully",
        data: category,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while creating category",
        error: error.message,
      });
    }
  }

  // @route GET /api/categories
  async getAllCategories(req, res) {
    try {
      const categories = await Category.find({ isDeleted: false });

      return res.status(200).json({
        success: true,
        count: categories.length,
        data: categories,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching categories",
        error: error.message,
      });
    }
  }

  // @route GET /api/categories/:id
  async getCategoryById(req, res) {
    try {
      const category = await Category.findOne({
        _id: req.params.id,
        isDeleted: false,
      });

      if (!category) {
        return res.status(404).json({
          success: false,
          message: "category not found",
        });
      }

      return res.status(200).json({
        success: true,
        data: category,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching category",
        error: error.message,
      });
    }
  }

  // @route PUT /api/categories/:id
  async updateCategory(req, res) {
    try {
      const category = await Category.findById(req.params.id);

      if (!category || category.isDeleted) {
        return res.status(404).json({
          success: false,
          message: "category not found",
        });
      }

      const { name, description, isActive } = req.body;

      if (name) {
        category.name = name;
        category.slug = slugify(name, { lower: true });
      }

      if (description !== undefined) category.description = description;
      if (isActive !== undefined) category.isActive = isActive;
      if (req.file) category.image = req.file.path;

      await category.save();

      return res.status(200).json({
        success: true,
        message: "category updated successfully",
        data: category,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while updating category",
        error: error.message,
      });
    }
  }

  // @route DELETE /api/categories/:id  (soft delete)
  async deleteCategory(req, res) {
    try {
      const category = await Category.findById(req.params.id);

      if (!category || category.isDeleted) {
        return res.status(404).json({
          success: false,
          message: "category not found",
        });
      }

      category.isDeleted = true;
      await category.save();

      return res.status(200).json({
        success: true,
        message: "category deleted successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while deleting category",
        error: error.message,
      });
    }
  }

  // @route PUT /api/categories/restore/:id
  async restoreCategory(req, res) {
    try {
      const category = await Category.findById(req.params.id);

      if (!category) {
        return res.status(404).json({
          success: false,
          message: "category not found",
        });
      }

      category.isDeleted = false;
      await category.save();

      return res.status(200).json({
        success: true,
        message: "category restored successfully",
        data: category,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while restoring category",
        error: error.message,
      });
    }
  }
}

module.exports = new CategoryController();
