const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../data/database");
const router = express.Router();
const { ObjectId } = require("mongodb");

router.get("/", function (req, res) {
  res.render("welcome");
});

router.get("/signup", function (req, res) {
  let sessionInputData = req.session.inputData;
  if (!sessionInputData)
    sessionInputData = {
      hasError: false,
      email: "",
      confirmEmail: "",
      password: "",
    };
  req.session.inputData = null;
  res.render("signup", { inputData: sessionInputData });
});

router.get("/login", function (req, res) {
  let sessionInputData = req.session.inputData;
  if (!sessionInputData)
    sessionInputData = {
      hasError: false,
      email: "",
      password: "",
    };
  req.session.inputData = null;
  res.render("login", { inputData: sessionInputData });
});

router.post("/signup", async function (req, res) {
  const enteredEmail = req.body.email;
  const confirmEmail = req.body["confirm-email"];
  const enteredPassword = req.body.password;

  if (
    !enteredEmail ||
    !enteredPassword ||
    !confirmEmail ||
    !enteredEmail.includes("@") ||
    enteredPassword.trim().length < 6 ||
    confirmEmail !== enteredEmail ||
    enteredEmail.trim().length === 0
  ) {
    // storing user data entered in form of sessions so that they dont have to
    // enter all of it again in case they made a mistake
    req.session.inputData = {
      hasError: true,
      message: "Invalid input - please check your data",
      email: enteredEmail,
      confirmEmail,
      password: enteredPassword,
    };

    req.session.save(function () {
      res.redirect("/signup");
    });
    return;
  }

  const existingUser = await db
    .getDb()
    .collection("users")
    .findOne({ email: enteredEmail });
  if (existingUser) {
    req.session.inputData = {
      hasError: true,
      message: "User exists already!",
      email: enteredEmail,
      confirmEmail,
      password: enteredPassword,
    };
    req.session.save(function () {
      res.redirect("/signup");
    });
    return;
  }

  const hashedPassword = await bcrypt.hash(enteredPassword, 12);
  const userData = {
    email: req.body.email,
    password: hashedPassword,
  };

  await db.getDb().collection("users").insertOne(userData);
  res.redirect("/login");
});

router.post("/login", async function (req, res) {
  const enteredEmail = req.body.email;
  const enteredPassword = req.body.password;
  const userData = await db
    .getDb()
    .collection("users")
    .findOne({ email: enteredEmail });

  if (!userData) {
    req.session.inputData = {
      hasError: true,
      message: "Could not log you in - please check your credentials!",
      email: enteredEmail,
      password: enteredPassword,
    };
    req.session.save(function () {
      res.redirect("/login");
    });
    return;
  }
  const passwordsAreEqual = await bcrypt.compare(
    enteredPassword,
    userData.password,
  );

  if (!passwordsAreEqual) {
    req.session.inputData = {
      hasError: true,
      message: "Could not log you in - please check your credentials!",
      email: enteredEmail,
      password: enteredPassword,
    };
    req.session.save(function () {
      res.redirect("/login");
    });
    return;
  }

  req.session.user = {
    id: userData._id.toString(),
    email: userData.email,
    isAdmin: userData.isAdmin,
  };
  req.session.isAuthenticated = true;
  req.session.save(function () {
    res.redirect("/profile");
  });
});

router.get("/admin", async function (req, res) {
  if (!req.session.isAuthenticated) return res.status(401).render("401");
  const user = await db
    .getDb()
    .collection("users")
    .findOne({ _id: ObjectId.createFromHexString(req.session.user.id) });
  if (!user || !user.isAdmin) return res.status(403).render("403");
  res.render("admin");
});

router.get("/profile", function (req, res) {
  if (!req.session.isAuthenticated) return res.status(401).render("401");
  res.render("profile");
});

router.post("/logout", function (req, res) {
  req.session.user = null;
  req.session.isAuthenticated = false;
  res.redirect("/");
});

module.exports = router;
