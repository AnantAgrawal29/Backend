const User = require("../model/user.model");
const authUtil = require("../util/authentication");

function getSignup(req, res) {
  res.render("customer/auth/signup");
}

function getLogin(req, res) {
  res.render("customer/auth/login");
}

async function signup(req, res) {
  const data = req.body;
  if (
    !data.email ||
    !data.confirmEmail ||
    data.email !== data.confirmEmail ||
    data.email.trim() === "" ||
    data.password.trim().length < 6
  )
    return;

  const user = new User(
    data.email,
    data.password,
    data.fullName,
    data.street,
    data.postalCode,
    data.city,
  );

  const existingUser = await user.getUserWithSameEmail();

  if (existingUser) return res.redirect("/signup");
  await user.signup();

  res.redirect("/login");
}

async function login(req, res) {
  const data = req.body;
  const user = new User(data.email, data.password);
  const existingUser = await user.getUserWithSameEmail();

  if (!existingUser) return res.redirect("/login");

  console.log(existingUser);
  const hasCorrectPass = await user.hasMatchingPassword(existingUser.password);
  if (!hasCorrectPass) return res.redirect("/login");

  authUtil.createUserSession(req, user, function (req, res) {
    res.redirect("/");
  });
}

module.exports = {
  getSignup,
  getLogin,
  signup,
  login,
};
