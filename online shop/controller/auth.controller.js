const { nextTick } = require("process");
const User = require("../model/user.model");
const authUtil = require("../util/authentication");
const crypto = require("crypto");

function getSignup(req, res) {
  res.render("customer/auth/signup");
}

function getLogin(req, res) {
  res.render("customer/auth/login");
}

async function signup(req, res, next) {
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
  try {
    await user.signup();
  } catch (error) {
    next(error);
    return;
  }

  res.redirect("/login");
}

async function login(req, res, next) {
  const data = req.body;
  const user = new User(data.email, data.password);
  let existingUser;

  try {
    existingUser = await user.getUserWithSameEmail();
  } catch (error) {
    next(error);
    return;
  }

  if (!existingUser) return res.redirect("/login");

  console.log(existingUser);
  const hasCorrectPass = await user.hasMatchingPassword(existingUser.password);
  if (!hasCorrectPass) return res.redirect("/login");

  authUtil.createUserSession(req, existingUser, function () {
    // give this browser a BRAND NEW identity, now that it's authenticated
    const newId = crypto.randomBytes(16).toString("hex");
    res.cookie("csrf_sid", newId, {
      signed: true,
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    });
    res.redirect("/");
  });
}

function logout(req, res) {
  authUtil.destroyUserSession(req);
  res.redirect("/login");
}

module.exports = {
  getSignup,
  getLogin,
  signup,
  login,
  logout,
};
