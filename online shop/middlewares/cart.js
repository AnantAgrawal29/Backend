const Cart = require("../model/cart.model");

function initializeCart(req, res, next) {
  const cart = new Cart(req.session.cart ? req.session.cart.items : []);
  res.locals.cart = cart;
  next();
}

module.exports = initializeCart;
