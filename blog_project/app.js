require("dotenv").config();
const express = require("express");
const DbCon = require("./app/config/db");
// const path=require('path')

const app = express();
DbCon();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const authRoutes=require('./app/routes/authRoutes')
const blogRoutes=require('./app/routes/blogRoutes')

app.use(authRoutes)
app.use(blogRoutes)

const PORT = 3006;

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
