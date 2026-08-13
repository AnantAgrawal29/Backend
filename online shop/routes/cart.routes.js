const express = require("express");
const { getCartItems, addCartItem } = require("../controller/cart.controller");

const router = express.Router();

router.get("/", getCartItems);
router.post("/items", addCartItem);

module.exports = router;
