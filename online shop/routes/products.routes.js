const express = require("express");
const prodControl = require("../controller/product.controller");
const router = express.Router();

router.get("/products", prodControl.getProducts);

router.get("/product/:id", prodControl.getProductById);

router.post("/product/:id", prodControl.addProductToCart);

module.exports = router;
