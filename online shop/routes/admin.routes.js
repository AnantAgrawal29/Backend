const express = require("express");
const router = express.Router();

const {
  getProducts,
  addNewProduct,
  getNewProduct,
  getUpdateProduct,
  updateProduct,
  getOrders,
  deleteProduct,
  updateOrder,
} = require("../controller/admin.controller");

const imageUpload = require("../middlewares/image-upload");

router.get("/products", getProducts);

router.get("/orders", getOrders);

router.patch("/orders/:id", updateOrder);

router.get("/product/new", getNewProduct);

router.post("/products", imageUpload, addNewProduct);

router.get("/products/:id", getUpdateProduct);

router.post("/products/:id", imageUpload, updateProduct);

router.post("/delete/:id", deleteProduct);

module.exports = router;
