const express = require("express");
const router = express.Router();

router.get("/products", function (req, res) {
  res.render("customer/products/all-products");
});

router.get("/product/:id", function (req, res) {
  res.render("customer/products/product");
});

router.post("/product/:id", function (req, res) {
  console.log(req.params.id);
  res.redirect("/cart");
});

module.exports = router;
