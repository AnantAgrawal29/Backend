const User = require("../model/user.model");

function getSignup(req, res) {
  res.render("customer/auth/signup");
}

function getLogin(req, res) {
  res.render("customer/auth/login");
}

async function signup(req, res) {
  const data = req.body;

  if (data.email !== data.confirmEmail || data.email.trim() === "") return;

  const user = new User(
    data.email,
    data.password,
    data.fullName,
    data.street,
    data.postalCode,
    data.city,
  );

  await user.signup();

  res.redirect("/login");
}

function login(req, res) {
  const data = req.body;
  console.log(data);
  res.render("login");
}

module.exports = {
  getSignup,
  getLogin,
  signup,
  login,
};
