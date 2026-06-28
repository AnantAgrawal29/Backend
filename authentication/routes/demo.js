const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../data/database");
const { hash } = require("node:crypto");
const router = express.Router();

router.get("/", function (req, res) {
  res.render("welcome");
});

router.get("/signup", function (req, res) {
  res.render("signup");
});

router.get("/login", function (req, res) {
  res.render("login");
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
  )
    return res.redirect("/signup");
  const existingUser = await db
    .getDb()
    .collection("users")
    .findOne({ email: enteredEmail });
  if (existingUser) return res.redirect("/signup");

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

  if (!userData) return res.redirect("/login");
  const passwordsAreEqual = await bcrypt.compare(
    enteredPassword,
    userData.password,
  );
  if (!passwordsAreEqual) return res.redirect("/login");
  res.redirect("/admin");
});

router.get("/admin", function (req, res) {
  res.render("admin");
});

router.post("/logout", function (req, res) {});

module.exports = router;
