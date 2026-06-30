const express = require("express");
const bcrypt = require("bcryptjs");

const router = express.Router();

const {
  getSignup,
  getLogin,
  logout,
  login,
  signup,
  get401,
} = require("../controllers/auth-controller");

router.get("/signup", getSignup);
router.get("/login", getLogin);
router.get("/401", get401);

router.post("/signup", signup);

router.post("/login", login);
router.post("/logout", logout);

module.exports = router;
