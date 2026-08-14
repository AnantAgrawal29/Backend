const express = require("express");
const {
  getCartItems,
  addCartItem,
  updateCartItem,
} = require("../controller/cart.controller");

const router = express.Router();

router.get("/", getCartItems);
router.post("/items", addCartItem);
router.patch("/items", updateCartItem); // update only some part of data therefore patch

module.exports = router;
