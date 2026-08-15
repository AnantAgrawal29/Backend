const Order = require("../model/order.model");
const User = require("../model/user.model");

async function getOrders(req, res, next) {
  try {
    const orders = await Order.findAllForUser(res.locals.uid);
    res.render("customer/orders/all-orders", { orders });
  } catch (err) {
    next(err);
  }
}

async function addOrder(req, res, next) {
  const cart = req.session.cart;
  let userDoc;
  try {
    userDoc = await User.getUserById(req.session.uid);
    console.log(userDoc);
  } catch (err) {
    next(err);
    return;
  }
  const order = new Order(cart, userDoc);
  try {
    await order.save();
  } catch (err) {
    return next(err);
  }
  req.session.cart = null;
  res.redirect("/orders");
}

module.exports = {
  getOrders,
  addOrder,
};
