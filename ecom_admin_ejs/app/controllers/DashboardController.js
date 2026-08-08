const Category = require('../models/Category');
const Product = require('../models/Product');

class DashboardController {
  async home(req, res) {
    try {
      const totalProducts = await Product.countDocuments();
      const totalCategories = await Category.countDocuments({ parent: null });
      const totalSubcategories = await Category.countDocuments({ parent: { $ne: null } });

      const productsByCategory = await Product.aggregate([
        {
          $group: {
            _id: '$category',
            count: { $sum: 1 }
          }
        },
        {
          $lookup: {
            from: 'categories',
            localField: '_id',
            foreignField: '_id',
            as: 'categoryInfo'
          }
        },
        { $unwind: '$categoryInfo' },
        {
          $project: {
            _id: 0,
            categoryName: '$categoryInfo.name',
            count: 1
          }
        },
        { $sort: { categoryName: 1 } }
      ]);

      const productsBySubcategory = await Product.aggregate([
        {
          $group: {
            _id: '$subcategory',
            count: { $sum: 1 }
          }
        },
        {
          $lookup: {
            from: 'categories',
            localField: '_id',
            foreignField: '_id',
            as: 'subcategoryInfo'
          }
        },
        { $unwind: '$subcategoryInfo' },
        {
          $project: {
            _id: 0,
            subcategoryName: '$subcategoryInfo.name',
            count: 1
          }
        },
        { $sort: { subcategoryName: 1 } }
      ]);

      res.render('dashboard/home', {
        totalProducts,
        totalCategories,
        totalSubcategories,
        productsByCategory,
        productsBySubcategory
      });
    } catch (err) {
      res.render('dashboard/home', {
        totalProducts: 0,
        totalCategories: 0,
        totalSubcategories: 0,
        productsByCategory: [],
        productsBySubcategory: []
      });
    }
  }
}

module.exports = new DashboardController();
