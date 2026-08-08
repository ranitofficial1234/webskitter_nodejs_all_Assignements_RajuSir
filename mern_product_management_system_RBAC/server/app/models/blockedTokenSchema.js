const mongoose = require("mongoose");

const blockedTokenSchema = new mongoose.Schema({
  token: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, expires: "15m" }, 
});

module.exports = mongoose.model("BlockedToken", blockedTokenSchema);