const { STRIPE_API_KEY, YOUR_DOMAIN } = require("../config/config");
const Order = require("../model/order.model");
const User = require("../model/user.model");
const stripe = require("stripe")(STRIPE_API_KEY);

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
  const session = await stripe.checkout.sessions.create({
    line_items: cart.items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.product.title,
        },
        unit_amount: +item.product.price.toFixed(2) * 100,
      },
      quantity: +item.quantity,
    })),
    mode: "payment",
    success_url: `${YOUR_DOMAIN}/orders/success`,
    cancel_url: `${YOUR_DOMAIN}/orders/failure`,
    payment_method_types: ["card"],
  });

  res.redirect(303, session.url);
}

function getSuccess(req, res) {
  res.render("customer/orders/success");
}

function getFailure(req, res) {
  res.render("customer/orders/failure");
}

module.exports = {
  getOrders,
  addOrder,
  getSuccess,
  getFailure,
};
