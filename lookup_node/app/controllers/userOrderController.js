const User = require("../models/userSchema");
const Order = require("../models/orderSchema");

class UserOrderController {
  getUsersWithOrders = async (req, res) => {
    try {
      const result = await User.aggregate([
        {
          $lookup: {
            from: "orders",
            localField: "_id",
            foreignField: "userId",
            as: "orders",
          },
        },
      ]);
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };

  getTotalAmountPerUser = async (req, res) => {
    try {
      const result = await Order.aggregate([
        {
          $lookup: {
            from: "users",
            localField: "userId",
            foreignField: "_id",
            as: "userInfo",
          },
        },
        { $unwind: "$userInfo" },
        {
          $group: {
            _id: "$userInfo._id",
            userName: { $first: "$userInfo.name" },
            totalAmount: { $sum: "$totalAmount" },
          },
        },
        { $project: { _id: 0, userName: 1, totalAmount: 1 } },
      ]);
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };

  getUsersWithNoOrders = async (req, res) => {
    try {
      const result = await User.aggregate([
        {
          $lookup: {
            from: "orders",
            localField: "_id",
            foreignField: "userId",
            as: "orders",
          },
        },
        { $match: { orders: { $size: 0 } } },
        { $project: { name: 1, email: 1 } },
      ]);
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };

  getTop5Customers = async (req, res) => {
    try {
      const result = await Order.aggregate([
        {
          $lookup: {
            from: "users",
            localField: "userId",
            foreignField: "_id",
            as: "userInfo",
          },
        },
        { $unwind: "$userInfo" },
        {
          $group: {
            _id: "$userInfo._id",
            userName: { $first: "$userInfo.name" },
            totalSpent: { $sum: "$totalAmount" },
          },
        },
        { $sort: { totalSpent: -1 } },
        { $limit: 5 },
        { $project: { _id: 0, userName: 1, totalSpent: 1 } },
      ]);
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
}

module.exports = new UserOrderController();
