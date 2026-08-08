const Product=require('../models/productSchema')

class ProductController {
    async getAllProducts(req, res) {
      const filter = {
        status: "active",
        isDeleted: false,
      };
  
      if (req.query.category) {
        filter.category = req.query.category;
      }
  
      if (req.query.size) {
        filter.size = req.query.size;
      }
  
      if (req.query.search) {
        filter.name = {
          $regex: req.query.search,
          $options: "i",
        };
      }
  
      const products = await Product.find(filter);
  
      res.render("user/products", {
        products,
        user: req.user,
      });
    }
  
    async productDetails(req, res) {
      const product = await Product.findById(req.params.id);
  
      res.render("user/product-details", {
        product,
        user: req.user,
      });
    }
  }
  
  module.exports = new ProductController();