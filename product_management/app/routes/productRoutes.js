const express = require("express");
const router = express.Router();
const ProductController=require('../controllers/productController')
const authMiddleware=require('../middleware/authMiddleware')

router.get(
    "/products",
    authMiddleware,
    ProductController.getAllProducts
  );
  
  router.get(
    "/products/:id",
    authMiddleware,
    ProductController.productDetails
  );
  
  module.exports = router;