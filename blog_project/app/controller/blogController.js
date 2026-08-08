const Blog = require('../models/blogSchema')

class BlogController {

    // ✍️ CREATE BLOG (AUTHOR)
    async createBlog(req, res) {
      try {
        const blog = await Blog.create({
          title: req.body.title,
          content: req.body.content,
          author: req.user.id
        });
  
        return res.status(201).json({
          success: true,
          data: blog
        });
  
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      }
    }
  
    // ✍️ AUTHOR - MY BLOGS
    async myBlogs(req, res) {
      try {
        const blogs = await Blog.find({ author: req.user.id });
  
        return res.json({
          success: true,
          data: blogs
        });
  
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      }
    }
  
    // 👤 USER - VIEW PUBLISHED BLOGS
    async publishedBlogs(req, res) {
      try {
        const blogs = await Blog.find({ status: "published" });
  
        return res.json({
          success: true,
          data: blogs
        });
  
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      }
    }
  
    // 🛡️ ADMIN - VIEW ALL BLOGS
    async allBlogs(req, res) {
      try {
        const blogs = await Blog.find().populate("author");
  
        return res.json({
          success: true,
          data: blogs
        });
  
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      }
    }
  
    // 🛡️ ADMIN - PUBLISH BLOG
    async publishBlog(req, res) {
      try {
        const blog = await Blog.findByIdAndUpdate(
          req.params.id,
          { status: "published" },
          { new: true }
        );
  
        return res.json({
          success: true,
          message: "Blog published",
          data: blog
        });
  
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      }
    }
  
    // 🛡️ ADMIN - DELETE BLOG
    async deleteBlog(req, res) {
      try {
        await Blog.findByIdAndDelete(req.params.id);
  
        return res.json({
          success: true,
          message: "Blog deleted"
        });
  
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      }
    }
  
  }
  
  module.exports = new BlogController();