const express = require("express");
const {
  getSignup,
  getLogin,
  signup,
  login,
} = require("../controller/auth.controller");

const router = express.Router();

router.get("/login", getLogin);

router.get("/signup", getSignup);

router.post("/login", login);

router.post("/signup", signup);

module.exports = router;
