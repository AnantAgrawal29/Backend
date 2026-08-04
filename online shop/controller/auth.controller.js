const crypto = require("crypto");

// Model
const User = require("../model/user.model");

// Utilities
const authUtil = require("../util/authentication");
const { userDetailsAreValid } = require("../util/validation");
const { getSessionData, flashDataToSession } = require("../util/session-flash");
const { errorMonitor } = require("events");

function getSignup(req, res) {
  let sessionData = getSessionData(req);
  if (!sessionData)
    sessionData = {
      email: "",
      password: "",
      confirmEmail: "",
      name: "",
      street: "",
      postalCode: "",
      city: "",
    };
  res.render("customer/auth/signup", { inputData: sessionData });
}

function getLogin(req, res) {
  let sessionData = getSessionData(req);
  if (!sessionData)
    sessionData = {
      email: "",
      password: "",
    };
  res.render("customer/auth/login", { inputData: sessionData });
}

async function signup(req, res, next) {
  const data = req.body;
  const enteredData = {
    email: data.email,
    password: data.password,
    name: data.fullName,
    street: data.street,
    postalCode: data.postalCode,
    city: data.city,
    confirmEmail: data.confirmEmail,
  };

  if (!userDetailsAreValid(...Object.values(enteredData))) {
    flashDataToSession(
      req,
      {
        errorMessage:
          "Please check your input! Password should be atleast 6 characters and postal code should be atleast 5 character long",
        ...enteredData,
      },
      function () {
        res.redirect("/signup");
      },
    );
    return;
  }
  const user = new User(...Object.values(enteredData));

  try {
    const existingUser = await user.getUserWithSameEmail();
    if (existingUser) {
      flashDataToSession(
        req,
        {
          errorMessage: "User already exists! Try logging in instead!!",
          ...enteredData,
        },
        function () {
          res.redirect("/signup");
        },
      );
      return;
    }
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

  if (!existingUser) {
    flashDataToSession(
      req,
      {
        email: user.email,
        password: user.password,
        errorMessage: "User does not exist! Signup first",
      },
      function () {
        res.redirect("/login");
      },
    );
    return;
  }

  const hasCorrectPass = await user.hasMatchingPassword(existingUser.password);
  if (!hasCorrectPass) {
    flashDataToSession(
      req,
      {
        email: user.email,
        password: user.password,
        errorMessage:
          "Invalid Credentials, please double-check your email and password!",
      },
      function () {
        res.redirect("/login");
      },
    );
    return;
  }

  authUtil.createUserSession(req, existingUser, function () {
    // give this browser a BRAND NEW identity, now that it's authenticated
    const newId = crypto.randomBytes(16).toString("hex");
    res.cookie("csrf_sid", newId, {
      signed: true,
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    });
    if (req.session.isAdmin) return res.redirect("/admin/products");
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
