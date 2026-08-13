const Cart = require("../model/cart.model");
const Product = require("../model/product.model");

async function getCartItems(req, res) {
  const items = await Cart.getItems();
  res.render("customer/cart/cart");
}

async function addCartItem(req, res, next) {
  let product;
  try {
    product = await Product.findById(req.body.productId);
    console.log(product);
  } catch (error) {
    next(error);
    return;
  }

  const cart = res.locals.cart;

  cart.addItem(product);
  req.session.cart = cart;

  res.status(201).json({
    message: "Cart updated",
    newTotalItems: cart.totalQuantity,
  });
}

module.exports = {
  getCartItems,
  addCartItem,
};
