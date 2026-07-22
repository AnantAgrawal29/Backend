const express = require("express");
const csrfMiddleware = require("../middlewares/csrf.token");
const {
  getSignup,
  getLogin,
  signup,
  login,
} = require("../controller/auth.controller");

const router = express.Router();

router.get("/login", csrfMiddleware, getLogin);

router.get("/signup", csrfMiddleware, getSignup);

router.post("/login", login);

router.post("/signup", signup);

module.exports = router;
