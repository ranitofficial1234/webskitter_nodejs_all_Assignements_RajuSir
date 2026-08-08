const cloudinary = require('cloudinary').v2;
const Product = require('../models/productSchema');
const ApiError = require('../utils/apiError');
const logger = require('../config/logger');

class ProductController {
  constructor() {
    this.deleteImageFromCloudinary = this.deleteImageFromCloudinary.bind(this);
    this.getAll = this.getAll.bind(this);
    this.getOne = this.getOne.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.remove = this.remove.bind(this);
  }

  async deleteImageFromCloudinary(publicId) {
    if (!publicId) return;
    await cloudinary.uploader.destroy(publicId);
    logger.info(`Cloudinary image unlinked: ${publicId}`);
  }

  async getAll(req, res, next) {
    try {
      const products = await Product.find().sort({ createdAt: -1 });
      res.status(200).json({ success: true, count: products.length, data: products });
    } catch (err) {
      next(err);
    }
  }

  async getOne(req, res, next) {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) throw new ApiError(404, 'Product not found');
      res.status(200).json({ success: true, data: product });
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const { name, description, price } = req.body;
      if (!name || price === undefined) {
        throw new ApiError(400, 'Name and price are required');
      }

      const product = await Product.create({
        name,
        description,
        price,
        imageUrl: req.file ? req.file.path : null,
        imagePublicId: req.file ? req.file.filename : null,
        createdBy: req.user._id,
      });

      logger.info(`Product created: ${product._id}`);

      res.status(201).json({ success: true, message: 'Product created', data: product });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) throw new ApiError(404, 'Product not found');

      const { name, description, price } = req.body;
      if (name !== undefined) product.name = name;
      if (description !== undefined) product.description = description;
      if (price !== undefined) product.price = price;

      if (req.file) {
        const oldPublicId = product.imagePublicId;

        product.imageUrl = req.file.path;
        product.imagePublicId = req.file.filename;
        logger.info(`Image uploaded to Cloudinary: ${req.file.filename}`);

        await this.deleteImageFromCloudinary(oldPublicId);
      }

      await product.save();

      res.status(200).json({ success: true, message: 'Product updated', data: product });
    } catch (err) {
      next(err);
    }
  }

  async remove(req, res, next) {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) throw new ApiError(404, 'Product not found');

      await this.deleteImageFromCloudinary(product.imagePublicId);
      await product.deleteOne();

      res.status(200).json({ success: true, message: 'Product deleted' });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new ProductController();