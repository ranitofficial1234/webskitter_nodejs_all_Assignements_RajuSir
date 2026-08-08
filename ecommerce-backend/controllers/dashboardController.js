const User = require("../models/User");
const Product = require("../models/Product");
const Category = require("../models/Category");
const Brand = require("../models/Brand");
const Order = require("../models/Order");

class DashboardController {
  // @route GET /api/dashboard
  async getDashboardData(req, res) {
    try {
      const totalUsers = await User.countDocuments({ isDeleted: false });
      const totalProducts = await Product.countDocuments({
        isDeleted: false,
      });
      const totalCategories = await Category.countDocuments({
        isDeleted: false,
      });
      const totalBrands = await Brand.countDocuments({ isDeleted: false });
      const totalOrders = await Order.countDocuments();

      // total revenue from delivered / paid orders
      const orders = await Order.find({ paymentStatus: "paid" });
      let totalRevenue = 0;
      orders.forEach((order) => {
        totalRevenue += order.totalAmount;
      });

      // recent orders
      const recentOrders = await Order.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .populate("user", "name email");

      // low stock products
      const lowStockProducts = await Product.find({
        stockStatus: "low-stock",
        isDeleted: false,
      }).limit(10);

      // top selling products - based on numReviews as beginner logic
      const topSellingProducts = await Product.find({ isDeleted: false })
        .sort({ numReviews: -1 })
        .limit(5);

      // monthly sales - simple grouping by month
      const monthlySales = await Order.aggregate([
        {
          $match: { paymentStatus: "paid" },
        },
        {
          $group: {
            _id: { $month: "$createdAt" },
            totalSales: { $sum: "$totalAmount" },
            count: { $sum: 1 },
          },
        },
      ]);

      return res.status(200).json({
        success: true,
        data: {
          totalUsers,
          totalProducts,
          totalCategories,
          totalBrands,
          totalOrders,
          totalRevenue,
          recentOrders,
          lowStockProducts,
          topSellingProducts,
          monthlySales,
        },
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching dashboard data",
        error: error.message,
      });
    }
  }

  // @route GET /api/dashboard/users
  async getAllUsers(req, res) {
    try {
      const users = await User.find({ isDeleted: false }).select(
        "-password -refreshToken"
      );

      return res.status(200).json({
        success: true,
        count: users.length,
        data: users,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while fetching users",
        error: error.message,
      });
    }
  }

  // @route PUT /api/dashboard/users/:id/block
  async blockUser(req, res) {
    try {
      const user = await User.findById(req.params.id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "user not found",
        });
      }

      user.isDeleted = true;
      await user.save();

      return res.status(200).json({
        success: true,
        message: "user blocked successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "something went wrong while blocking user",
        error: error.message,
      });
    }
  }
}

module.exports = new DashboardController();
