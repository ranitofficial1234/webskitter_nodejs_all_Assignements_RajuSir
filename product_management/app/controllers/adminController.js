const Product=require('../models/productSchema')
const User=require('../models/userSchema')
const Category=require('../models/categorySchema')
const slugify=require('slugify')

class AdminController {
    async dashboard(req, res) {
      const totalProducts = await Product.countDocuments();
  
      const activeProducts = await Product.countDocuments({
        status: "active",
      });
  
      const inactiveProducts = await Product.countDocuments({
        status: "inactive",
      });
  
      const totalCategories = await Category.countDocuments();
  
      const totalUsers = await User.countDocuments();
  
      res.render("admin/dashboard", {
        totalProducts,
        activeProducts,
        inactiveProducts,
        totalCategories,
        totalUsers,
        user: req.user,
      });
    }
  
    async createProduct(req, res) {
      try {
        const {
          name,
          description,
          category,
          size,
          price,
          stock,
          status,
        } = req.body;
  
        await Product.create({
          name,
          slug: slugify(name),
          description,
          category,
          size,
          price,
          stock,
          status,
          image: req.file.filename,
          createdBy: req.user.id,
        });
  
        res.redirect("/admin/products");
      } catch (error) {
        console.log(error);
      }
    }
  
    async getProducts(req, res) {
      const products = await Product.find({ isDeleted: false });
  
      res.render("admin/products", {
        products,
        user: req.user,
      });
    }
  
    async deleteProduct(req, res) {
      await Product.findByIdAndUpdate(req.params.id, {
        isDeleted: true,
      });
  
      res.redirect("/admin/products");
    }
  
    async toggleStatus(req, res) {
      const product = await Product.findById(req.params.id);
  
      product.status =
        product.status === "active" ? "inactive" : "active";
  
      await product.save();
  
      res.redirect("/admin/products");
    }

    async editPage(req, res) {
      const product = await Product.findById(req.params.id);
  
      res.render("admin/edit-product", {
        product,
        user: req.user,
      });
    }
  
    async updateProduct(req, res) {
      const {
        name,
        description,
        category,
        size,
        price,
        stock,
        status,
      } = req.body;
  
      const updateData = {
        name,
        slug: slugify(name),
        description,
        category,
        size,
        price,
        stock,
        status,
      };
  
      if (req.file) {
        updateData.image = req.file.filename;
      }
  
      await Product.findByIdAndUpdate(req.params.id, updateData);
  
      res.redirect("/admin/products");
    }
  }
  
  module.exports = new AdminController();