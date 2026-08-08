const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

router.post("/createProduct", productController.createProduct);
router.get("/Products", productController.getAllProducts);
router.get("/Products/:id", productController.getProductById);
router.put("/Products/:id", productController.updateProduct);
router.delete("/Products/:id", productController.deleteProduct);

module.exports=router