const Product = require("../models/productSchema");

class ProductController {
  async createProduct(req, res) {
    try {
      const { name, descript, price, image, color, size, stock, category } =
        req.body;

      const pro = new Product({
        name,
        descript,
        price,
        image,
        color,
        size,
        stock,
        category,
      });

      const result = await pro.save();

      return res.status(201).json({
        success: true,
        message: "Product created successfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getProduct(req, res) {
    try {
      const data = await Product.find();
      if (!data || data.length === 0) {
        return res.status(404).json({
          success: false,
          message: "No products found",
        });
      }
      return res.status(200).json({
        success: true,
        message: "got product successfully",
        total: data.length,
        data: data,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async getProductByID(req, res) {
    try {
      const id = req.params.id;
      const data = await Product.findById(id);
      return res.status(201).json({
        success: true,
        message: "got product by id successfully",
        data: data,
      });
    } catch (error) {
      return res.status(501).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateProductByID(req, res) {
    try {
      const id = req.params.id;
      const data = await Product.findByIdAndUpdate(id, req.body, { new: true });
      return res.status(202).json({
        success: true,
        message: "product updated successfully",
        data: data,
      });
    } catch (error) {
      return res.status(502).json({
        success: false,
        message: error.message,
      });
    }
  }
  async updateProductImage(req,res){
    try {
      const id = req.params.id
      const data = await Product.findById(id)
      if(!data){
        return res.status(404).json({
          success:false,
          message:'product not found'
        })
      }
      product.image = req.file.path;

      await data.save();

      return res.status(200).json({
        success: true,
        message: "Product image updated successfully",
        data: product,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      })
    }
  }
  async softDeleteProductByID(req, res) {
    try {
      const id = req.params.id;

      const data = await Product.findByIdAndUpdate(
        id,
        { isDeleted: true },
        { new: true }
      );

      if (!data) {
        return res.status(203).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(503).json({
        success: true,
        message: "Product moved to trash (soft deleted)",
        data,
      });
    } catch (error) {
      return res.status(504).json({
        success: false,
        message: error.message,
      });
    }
  }
  async restoreProductByID(req, res) {
    try {
      const id = req.params.id;

      const data = await Product.findByIdAndUpdate(
        id,
        { isDeleted: false },
        { new: true }
      );

      if (!data) {
        return res.status(204).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(205).json({
        success: true,
        message: "Product restored successfully",
        data,
      });
    } catch (error) {
      return res.status(505).json({
        success: false,
        message: error.message,
      });
    }
  }
  async hardDeleteProductByID(req, res) {
    try {
      const id = req.params.id;
      const data = await Product.findByIdAndDelete(id);
      return res.status(205).json({
        success: true,
        message: "Student deleted successfully",
      });
    } catch (error) {
      return res.status(506).json({
        success: false,
        message: error.message,
      });
    }
  }
}
module.exports=new ProductController()