// server.js
// Entry point — creates Express app, connects DB, mounts routes

require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

// ── Middleware ─────────────────────────────────────────────────
app.use(express.json()); // Parse JSON request bodies

// ── Database ───────────────────────────────────────────────────
connectDB();

// ── Routes ─────────────────────────────────────────────────────
// All employee aggregation routes live under /api/employees
app.use("/api/employees", employeeRoutes);

// ── Root health check ─────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    message: "🎓 MongoDB Aggregation Pipeline Practice API",
    totalQuestions: 30,
    docs: "See README.md or Postman collection for all endpoints",
  });
});

// ── Global error handler ──────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("❌ Error:", err.message);
  res.status(500).json({ success: false, message: err.message });
});

// ── Start server ──────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📋 All 30 aggregation endpoints ready`);
});
