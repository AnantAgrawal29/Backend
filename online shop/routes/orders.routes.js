const express = require("express");
const {
  getOrders,
  addOrder,
  getSuccess,
  getFailure,
} = require("../controller/orders.controller");
const router = express.Router();

router.get("/", getOrders);
router.post("/", addOrder);
router.get("/success", getSuccess);
router.get("/failure", getFailure);

module.exports = router;
