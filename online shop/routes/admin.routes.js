const express = require("express");
const router = express.Router();

const {
  getProducts,
  addNewProduct,
  getNewProduct,
  getUpdateProduct,
  updateProduct,
  getOrders,
} = require("../controller/admin.controller");

const imageUpload = require("../middlewares/image-upload");

router.get("/products", getProducts);

router.get("/orders", getOrders);

router.get("/product/new", getNewProduct);

router.post("/products", imageUpload, addNewProduct);

router.get("/update-product", getUpdateProduct);

router.post("/update-product", imageUpload, updateProduct);

module.exports = router;
