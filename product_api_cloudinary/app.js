require("dotenv").config();
const express = require("express");
const DbCon = require("./app/config/db");
const router = require("./app/routes/productRoutes");
const Authrouter = require("./app/routes/authRoutes");
const UserRoutes = require("./app/routes/userProfileRoutes");

const app = express();

DbCon();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(router);
app.use(Authrouter);
app.use(UserRoutes);

const PORT = 4005;

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
