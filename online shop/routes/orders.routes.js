const express = require("express");
const { getOrders, addOrder } = require("../controller/orders.controller");
const router = express.Router();

router.get("/", getOrders);
router.post("/", addOrder);

module.exports = router;
