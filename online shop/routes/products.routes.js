const express = require("express");
const router = express.Router();

router.get("/products", function (req, res) {
  res.render("customer/product/all-products", { isAdmin: false });
});

router.get("/add-product", function (req, res) {
  res.render("customer/product/add-product");
});

router.post("/add-product", function (req, res) {
  console.log(req.body);
  res.render("customer/product/add-product");
});

router.get("/update-product", function (req, res) {
  res.render("customer/product/update-product");
});

router.post("/update-product", function (req, res) {
  console.log(req.body);
  res.render("customer/product/update-product");
});

router.get("/product/:id", function (req, res) {
  res.render("customer/product/product");
});

router.post("/product/:id", function (req, res) {
  console.log(req.params.id);
  res.render("product");
});

module.exports = router;
