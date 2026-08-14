const Cart = require("../model/cart.model");
const Product = require("../model/product.model");
const { updateProduct } = require("./admin.controller");

async function getCartItems(req, res) {
  res.render("customer/cart/cart");
}

async function addCartItem(req, res, next) {
  let product;
  try {
    product = await Product.findById(req.body.productId);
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

function updateCartItem(req, res) {
  const cart = res.locals.cart;
  const { updatedItemPrice } = cart.updateItem(
    req.body.productId,
    req.body.newQuantity,
  );
  req.session.cart = cart;
  console.log(cart);
  res.status(201).json({
    message: "Cart updated",
    updatedCartData: {
      newTotalQuantity: cart.totalQuantity,
      newTotalPrice: cart.totalPrice,
      itemTotalPrice: updatedItemPrice,
    },
  });
}

module.exports = {
  getCartItems,
  addCartItem,
  updateCartItem,
};
