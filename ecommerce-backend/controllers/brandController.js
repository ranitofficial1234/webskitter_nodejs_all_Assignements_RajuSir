const slugify = require("slugify");
const Brand = require("../models/Brand");

class BrandController {
  // @route POST /api/brands
  async createBrand(req, res) {
    try {
      const { name } = req.body;

      if (!name) {
        return res.status(400).json({
          success: false,
          message: "brand name is required",
        });
      }

      const slug = slugify(name, { lower: true });

      const existing = await Brand.findOne({ slug: slug });

      if (existing) {
        return res.status(400).json({
          success: false,
          message: "brand already exists",
        });
      }

      const brand = await Brand.create({
        name,
        slug,
        logo: req.file ? req.file.path : "",
      });

      return res.status(201).json({
        success: true,
        message: "brand created successfully",
        data: brand,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while creating brand",
        error: error.message,
      });
    }
  }

  // @route GET /api/brands
  async getAllBrands(req, res) {
    try {
      const brands = await Brand.find({ isDeleted: false });

      return res.status(200).json({
        success: true,
        count: brands.length,
        data: brands,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching brands",
        error: error.message,
      });
    }
  }

  // @route GET /api/brands/:id
  async getBrandById(req, res) {
    try {
      const brand = await Brand.findOne({
        _id: req.params.id,
        isDeleted: false,
      });

      if (!brand) {
        return res.status(404).json({
          success: false,
          message: "brand not found",
        });
      }

      return res.status(200).json({
        success: true,
        data: brand,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching brand",
        error: error.message,
      });
    }
  }

  // @route PUT /api/brands/:id
  async updateBrand(req, res) {
    try {
      const brand = await Brand.findById(req.params.id);

      if (!brand || brand.isDeleted) {
        return res.status(404).json({
          success: false,
          message: "brand not found",
        });
      }

      const { name, isActive } = req.body;

      if (name) {
        brand.name = name;
        brand.slug = slugify(name, { lower: true });
      }

      if (isActive !== undefined) brand.isActive = isActive;
      if (req.file) brand.logo = req.file.path;

      await brand.save();

      return res.status(200).json({
        success: true,
        message: "brand updated successfully",
        data: brand,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while updating brand",
        error: error.message,
      });
    }
  }

  // @route DELETE /api/brands/:id (soft delete)
  async deleteBrand(req, res) {
    try {
      const brand = await Brand.findById(req.params.id);

      if (!brand || brand.isDeleted) {
        return res.status(404).json({
          success: false,
          message: "brand not found",
        });
      }

      brand.isDeleted = true;
      await brand.save();

      return res.status(200).json({
        success: true,
        message: "brand deleted successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while deleting brand",
        error: error.message,
      });
    }
  }

  // @route PUT /api/brands/restore/:id
  async restoreBrand(req, res) {
    try {
      const brand = await Brand.findById(req.params.id);

      if (!brand) {
        return res.status(404).json({
          success: false,
          message: "brand not found",
        });
      }

      brand.isDeleted = false;
      await brand.save();

      return res.status(200).json({
        success: true,
        message: "brand restored successfully",
        data: brand,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while restoring brand",
        error: error.message,
      });
    }
  }
}

module.exports = new BrandController();
