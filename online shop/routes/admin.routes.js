const express = require("express");
const {
  getProducts,
  addNewProduct,
  getNewProduct,
  getUpdateProduct,
  updateProduct,
  getOrders,
} = require("../controller/admin.controller");
const router = express.Router();

router.get("/products", getProducts);

router.get("/orders", getOrders);

router.get("/product/new", getNewProduct);

router.post("/product/new", addNewProduct);

router.get("/update-product", getUpdateProduct);

router.post("/update-product", updateProduct);

module.exports = router;
