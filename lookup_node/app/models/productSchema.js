const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  stock: Number,
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  warehouseId: { type: mongoose.Schema.Types.ObjectId, ref: "Warehouse" },
});

module.exports = mongoose.model("Product", productSchema);