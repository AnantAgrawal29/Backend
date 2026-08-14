const express = require("express");
const order = require("../controller/orders.controller");
const router = express.Router();

router.get("/orders", function (req, res) {
  res.render("customer/orders");
});

router.post("/orders", function (req, res) {
  res.redirect("/orders");
});

module.exports = router;
