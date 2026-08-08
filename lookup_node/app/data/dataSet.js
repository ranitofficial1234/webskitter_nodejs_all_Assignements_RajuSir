const userData = [
  { name: "John", email: "john@example.com" },
  { name: "Priya", email: "priya@example.com" },
  { name: "Rahul", email: "rahul@example.com" },
  { name: "Sara", email: "sara@example.com" },
  { name: "Mike", email: "mike@example.com" },
  { name: "Anita", email: "anita@example.com" },
];

const categoryData = [
  { name: "Electronics" },
  { name: "Clothing" },
  { name: "Books" },
];

const warehouseData = [
  { name: "WH-North", location: "Delhi" },
  { name: "WH-South", location: "Chennai" },
];

const departmentData = [{ name: "IT" }, { name: "HR" }, { name: "Finance" }];

const courseData = [{ name: "MERN" }, { name: "Python" }, { name: "Java" }];

const makeProductData = (cats, warehouses) => [
  {
    name: "Laptop",
    price: 55000,
    stock: 10,
    categoryId: cats[0]._id,
    warehouseId: warehouses[0]._id,
  },
  {
    name: "Phone",
    price: 20000,
    stock: 25,
    categoryId: cats[0]._id,
    warehouseId: warehouses[0]._id,
  },
  {
    name: "T-Shirt",
    price: 500,
    stock: 100,
    categoryId: cats[1]._id,
    warehouseId: warehouses[1]._id,
  },
  {
    name: "Jeans",
    price: 1200,
    stock: 60,
    categoryId: cats[1]._id,
    warehouseId: warehouses[1]._id,
  },
  {
    name: "Novel",
    price: 300,
    stock: 200,
    categoryId: cats[2]._id,
    warehouseId: warehouses[1]._id,
  },
  {
    name: "Textbook",
    price: 800,
    stock: 80,
    categoryId: cats[2]._id,
    warehouseId: warehouses[0]._id,
  },
  {
    name: "Tablet",
    price: 30000,
    stock: 5,
    categoryId: cats[0]._id,
    warehouseId: warehouses[0]._id,
  },
];

const makeOrderData = (users, products) => {
  const now = new Date();
  const monthBack = (m) => new Date(now.getFullYear(), now.getMonth() - m, 15);

  return [
    {
      userId: users[0]._id,
      productId: products[0]._id,
      totalAmount: 55000,
      createdAt: monthBack(0),
    },
    {
      userId: users[0]._id,
      productId: products[1]._id,
      totalAmount: 20000,
      createdAt: monthBack(1),
    },
    {
      userId: users[1]._id,
      productId: products[2]._id,
      totalAmount: 500,
      createdAt: monthBack(0),
    },
    {
      userId: users[1]._id,
      productId: products[0]._id,
      totalAmount: 55000,
      createdAt: monthBack(2),
    },
    {
      userId: users[2]._id,
      productId: products[3]._id,
      totalAmount: 1200,
      createdAt: monthBack(0),
    },
    {
      userId: users[2]._id,
      productId: products[4]._id,
      totalAmount: 300,
      createdAt: monthBack(1),
    },
    {
      userId: users[3]._id,
      productId: products[5]._id,
      totalAmount: 800,
      createdAt: monthBack(2),
    },
    {
      userId: users[4]._id,
      productId: products[6]._id,
      totalAmount: 30000,
      createdAt: monthBack(0),
    },
    {
      userId: users[4]._id,
      productId: products[1]._id,
      totalAmount: 20000,
      createdAt: monthBack(1),
    },
    {
      userId: users[4]._id,
      productId: products[0]._id,
      totalAmount: 55000,
      createdAt: monthBack(0),
    },
  ];
};

const makeEmployeeData = (depts) => [
  { name: "Alice", salary: 70000, departmentId: depts[0]._id },
  { name: "Bob", salary: 65000, departmentId: depts[0]._id },
  { name: "Carol", salary: 50000, departmentId: depts[1]._id },
  { name: "David", salary: 45000, departmentId: depts[1]._id },
  { name: "Eva", salary: 48000, departmentId: depts[1]._id },
  { name: "Frank", salary: 80000, departmentId: depts[2]._id },
  { name: "Grace", salary: 72000, departmentId: depts[0]._id },
  { name: "Henry", salary: 60000, departmentId: depts[2]._id },
];

const makeStudentData = (courses) => [
  { name: "Raju", marks: 85, courseId: courses[0]._id },
  { name: "Sita", marks: 90, courseId: courses[0]._id },
  { name: "Ram", marks: 78, courseId: courses[1]._id },
  { name: "Shyam", marks: 92, courseId: courses[1]._id },
  { name: "Lata", marks: 70, courseId: courses[2]._id },
  { name: "Kiran", marks: 88, courseId: courses[0]._id },
  { name: "Mona", marks: 65, courseId: courses[2]._id },
];

const makePostData = (users) => [
  { title: "MongoDB Basics", authorId: users[0]._id },
  { title: "Aggregation Deep Dive", authorId: users[0]._id },
  { title: "Express Guide", authorId: users[1]._id },
  { title: "React Tips", authorId: users[1]._id },
  { title: "Node.js Streams", authorId: users[2]._id },
];

const makeCommentData = (posts) => [
  { postId: posts[0]._id, text: "Great post!" },
  { postId: posts[0]._id, text: "Very helpful" },
  { postId: posts[0]._id, text: "Thanks!" },
  { postId: posts[1]._id, text: "Loved it" },
  { postId: posts[2]._id, text: "Useful!" },
];

module.exports = {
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
};
