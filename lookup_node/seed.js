const mongoose = require("mongoose");

const User = require("./app/models/userSchema");
const Order = require("./app/models/orderSchema");
const Department = require("./app/models/departmentSchema");
const Employee = require("./app/models/employeeSchema");
const Category = require("./app/models/categorySchema");
const Product = require("./app/models/productSchema");
const Course = require("./app/models/courseSchema");
const Student = require("./app/models/studentSchema");
const Post = require("./app/models/postSchema");
const Comment = require("./app/models/commentSchema");
const Warehouse = require("./app/models/warehouseSchema");

const {
  userData,
  categoryData,
  warehouseData,
  departmentData,
  courseData,
  makeProductData,
  makeOrderData,
  makeEmployeeData,
  makeStudentData,
  makePostData,
  makeCommentData,
} = require("./app/data/dataSet");

mongoose.connect(
  "mongodb+srv://ranitofficial1234_db_user:ydeBce0P1kanXGND@cluster0.potxwmo.mongodb.net/"
);

const seedDB = async () => {
  try {
    await Promise.all([
      User.deleteMany({}),
      Order.deleteMany({}),
      Department.deleteMany({}),
      Employee.deleteMany({}),
      Category.deleteMany({}),
      Product.deleteMany({}),
      Course.deleteMany({}),
      Student.deleteMany({}),
      Post.deleteMany({}),
      Comment.deleteMany({}),
      Warehouse.deleteMany({}),
    ]);
    console.log("Collections cleared");

    const users = await User.insertMany(userData);
    const cats = await Category.insertMany(categoryData);
    const warehouses = await Warehouse.insertMany(warehouseData);
    const depts = await Department.insertMany(departmentData);
    const courses = await Course.insertMany(courseData);

    const products = await Product.insertMany(makeProductData(cats, warehouses));
    const posts = await Post.insertMany(makePostData(users));

    await Order.insertMany(makeOrderData(users, products));
    await Employee.insertMany(makeEmployeeData(depts));
    await Student.insertMany(makeStudentData(courses));
    await Comment.insertMany(makeCommentData(posts));

    console.log("Data inserted successfully");
  } catch (error) {
    console.log("Error:", error);
    process.exit(1);
  }
};

seedDB();