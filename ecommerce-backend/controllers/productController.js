const slugify = require("slugify");
const Product = require("../models/Product");

class ProductController {
  // @route POST /api/products
  async createProduct(req, res) {
    try {
      const {
        name,
        description,
        shortDescription,
        sku,
        barcode,
        price,
        discountPrice,
        quantity,
        brand,
        category,
        weight,
        dimensions,
        color,
        size,
        tags,
        isFeatured,
      } = req.body;

      if (!name || !price || !sku) {
        return res.status(400).json({
          success: false,
          message: "name, price and sku are required",
        });
      }

      const slug = slugify(name, { lower: true });

      const existing = await Product.findOne({ $or: [{ slug }, { sku }] });

      if (existing) {
        return res.status(400).json({
          success: false,
          message: "product with same name or sku already exists",
        });
      }

      let images = [];
      let thumbnail = "";

      // req.files will be array when using upload.array in route
      if (req.files && req.files.length > 0) {
        images = req.files.map((file) => file.path);
        thumbnail = req.files[0].path;
      }

      // stock status logic based on quantity
      let stockStatus = "in-stock";
      if (Number(quantity) === 0) {
        stockStatus = "out-of-stock";
      } else if (Number(quantity) <= 5) {
        stockStatus = "low-stock";
      }

      const product = await Product.create({
        name,
        slug,
        description,
        shortDescription,
        sku,
        barcode,
        price,
        discountPrice,
        quantity,
        brand,
        category,
        images,
        thumbnail,
        weight,
        dimensions,
        color,
        size,
        tags: tags ? tags.split(",") : [],
        isFeatured,
        stockStatus,
      });

      return res.status(201).json({
        success: true,
        message: "product created successfully",
        data: product,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while creating product",
        error: error.message,
      });
    }
  }

  // @route GET /api/products  (search, filter, sort, pagination)
  async getAllProducts(req, res) {
    try {
      const {
        search,
        category,
        brand,
        minPrice,
        maxPrice,
        color,
        size,
        rating,
        availability,
        sort,
        page,
        limit,
      } = req.query;

      let query = { isDeleted: false, status: "active" };

      // search by name, sku, tags
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: "i" } },
          { sku: { $regex: search, $options: "i" } },
          { tags: { $regex: search, $options: "i" } },
        ];
      }

      if (category) query.category = category;
      if (brand) query.brand = brand;
      if (color) query.color = color;
      if (size) query.size = size;

      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
      }

      if (rating) {
        query.averageRating = { $gte: Number(rating) };
      }

      if (availability) {
        query.stockStatus = availability;
      }

      // sorting
      let sortOption = { createdAt: -1 }; // newest by default

      if (sort === "oldest") sortOption = { createdAt: 1 };
      if (sort === "price-low-high") sortOption = { price: 1 };
      if (sort === "price-high-low") sortOption = { price: -1 };
      if (sort === "best-selling") sortOption = { numReviews: -1 };
      if (sort === "highest-rated") sortOption = { averageRating: -1 };
      if (sort === "popularity") sortOption = { numReviews: -1 };

      // pagination
      const pageNumber = Number(page) || 1;
      const pageLimit = Number(limit) || 10;
      const skip = (pageNumber - 1) * pageLimit;

      const products = await Product.find(query)
        .populate("brand", "name")
        .populate("category", "name")
        .sort(sortOption)
        .skip(skip)
        .limit(pageLimit);

      const total = await Product.countDocuments(query);

      return res.status(200).json({
        success: true,
        count: products.length,
        total: total,
        page: pageNumber,
        totalPages: Math.ceil(total / pageLimit),
        data: products,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching products",
        error: error.message,
      });
    }
  }

  // @route GET /api/products/:id
  async getProductById(req, res) {
    try {
      const product = await Product.findOne({
        _id: req.params.id,
        isDeleted: false,
      })
        .populate("brand", "name logo")
        .populate("category", "name");

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "product not found",
        });
      }

      // related products by same category
      const relatedProducts = await Product.find({
        category: product.category,
        _id: { $ne: product._id },
        isDeleted: false,
      }).limit(6);

      return res.status(200).json({
        success: true,
        data: product,
        relatedProducts: relatedProducts,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching product",
        error: error.message,
      });
    }
  }

  // @route PUT /api/products/:id
  async updateProduct(req, res) {
    try {
      const product = await Product.findById(req.params.id);

      if (!product || product.isDeleted) {
        return res.status(404).json({
          success: false,
          message: "product not found",
        });
      }

      const fields = [
        "name",
        "description",
        "shortDescription",
        "price",
        "discountPrice",
        "quantity",
        "brand",
        "category",
        "weight",
        "dimensions",
        "color",
        "size",
        "status",
        "isFeatured",
      ];

      fields.forEach((field) => {
        if (req.body[field] !== undefined) {
          product[field] = req.body[field];
        }
      });

      if (req.body.name) {
        product.slug = slugify(req.body.name, { lower: true });
      }

      if (req.body.tags) {
        product.tags = req.body.tags.split(",");
      }

      // update stock status based on new quantity
      if (req.body.quantity !== undefined) {
        const qty = Number(req.body.quantity);
        if (qty === 0) {
          product.stockStatus = "out-of-stock";
        } else if (qty <= 5) {
          product.stockStatus = "low-stock";
        } else {
          product.stockStatus = "in-stock";
        }
      }

      if (req.files && req.files.length > 0) {
        const newImages = req.files.map((file) => file.path);
        product.images = [...product.images, ...newImages];
      }

      await product.save();

      return res.status(200).json({
        success: true,
        message: "product updated successfully",
        data: product,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while updating product",
        error: error.message,
      });
    }
  }

  // @route DELETE /api/products/:id (soft delete)
  async deleteProduct(req, res) {
    try {
      const product = await Product.findById(req.params.id);

      if (!product || product.isDeleted) {
        return res.status(404).json({
          success: false,
          message: "product not found",
        });
      }

      product.isDeleted = true;
      await product.save();

      return res.status(200).json({
        success: true,
        message: "product deleted successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while deleting product",
        error: error.message,
      });
    }
  }

  // @route PUT /api/products/restore/:id
  async restoreProduct(req, res) {
    try {
      const product = await Product.findById(req.params.id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "product not found",
        });
      }

      product.isDeleted = false;
      await product.save();

      return res.status(200).json({
        success: true,
        message: "product restored successfully",
        data: product,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while restoring product",
        error: error.message,
      });
    }
  }

  // @route DELETE /api/products/:id/image
  async deleteProductImage(req, res) {
    try {
      const { imageUrl } = req.body;

      const product = await Product.findById(req.params.id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "product not found",
        });
      }

      product.images = product.images.filter((img) => img !== imageUrl);
      await product.save();

      return res.status(200).json({
        success: true,
        message: "image removed successfully",
        data: product,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while removing image",
        error: error.message,
      });
    }
  }
}

module.exports = new ProductController();
