const express = require("express");
const upload=require('../config/multer')
const productController = require("../controllers/productController");
const router = express.Router();

router.post("/create/api/products", productController.createProduct);
router.get("/list/api/products", productController.getProduct);
router.get("/singleProduct/api/products/:id", productController.getProductByID);
router.put(
  "/updateProduct/api/products/:id",
  productController.updateProductByID
);
router.delete(
  "/deleteProduct/api/products/:id",
  productController.softDeleteProductByID
);
router.patch(
  "/restoreProduct/api/products/:id/restore",
  productController.restoreProductByID
);
router.delete(
  "/deleteProduct/api/products/:id/force",
  productController.hardDeleteProductByID
);

router.post("/updateImage/api/products/:id",upload("product_images").single('image'),productController.updateProductImage)

module.exports=router