require("dotenv").config();
const express = require("express");
const dbcon = require("./app/config/db");
const authRoutes = require("./app/routes/authRoutes");
const userRoutes = require("./app/routes/userRoutes");
const adminRoutes = require("./app/routes/adminRoutes");


const app = express();
const port = 5000;
app.use(express.json());
dbcon();


app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
