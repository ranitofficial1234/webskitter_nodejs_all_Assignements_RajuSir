require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./app/config/db");
const authRoutes = require("./app/routes/authRoutes");
const categoryRoutes = require("./app/routes/categoryRoutes");
const labelRoutes = require("./app/routes/labelRoutes");
const reminderRoutes = require("./app/routes/reminderRoutes");
const reportRoutes = require("./app/routes/reportRoutes");
const taskRoutes = require("./app/routes/taskRoutes");
const userRoutes = require("./app/routes/userRoutes");



const app = express();
app.use(cors());
app.use(express.json()); 
app.use(cookieParser());
connectDB();


app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/labels", labelRoutes);
app.use("/api/reminders", reminderRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);



const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
