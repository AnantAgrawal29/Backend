const path = require("path");
const crypto = require("crypto");
const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const { MongoStore } = require("connect-mongo");

const db = require("./data/database");
const {
  CSRF_SECRET,
  SESSION_SECRET,
  MONGO_URI,
  COOKIE_SECRET,
} = require("./config/config");
const authRoutes = require("./routes/auth.routes");

const { doubleCsrf } = require("csrf-csrf");
const csrfMiddleware = require("./middlewares/csrf.token");
const errorMiddleware = require("./middlewares/error-handler");

const app = express();

const {
  invalidCsrfTokenError, // This is just for convenience if you plan on making your own middleware.
  generateCsrfToken, // Use this in your routes to provide a CSRF token.
  validateRequest, // Also a convenience if you plan on making your own middleware.
  doubleCsrfProtection, // This is the default CSRF protection middleware.
} = doubleCsrf({
  // below string generated from node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  // take the secret from here to a .env file before publishing -
  // check csrf-token-protection.js in root folder
  getSecret: (req) => CSRF_SECRET,
  getSessionIdentifier: (req) => req.csrfAnonymousId, // bind CSRF to a signed anonymous cookie
  getCsrfTokenFromRequest: (req) => req.body._csrf,
  cookieName: "online-shop.csrf-token",
  cookieOptions: {
    sameSite: "lax",
    secure: false,
    httpOnly: true,
    path: "/",
  },
});

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(
  session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: MONGO_URI,
      autoRemove: "native",
    }),
    cookie: {
      maxAge: 2 * 24 * 60 * 60 * 1000,
    },
  }),
);

// cookieParser(secret, options)
// Create a new cookie parser middleware function using the given secret and options. Secret is a string or array used for signing cookies. This is optional and if not specified, will not parse signed cookies. If a string is provided, this is used as the secret. If an array is provided, an attempt will be made to unsign the cookie with each secret in order.
app.use(cookieParser(COOKIE_SECRET));

app.use(function ensureAnonymousCsrfId(req, res, next) {
  const csrfAnonymousId = req.signedCookies.csrf_sid;

  if (csrfAnonymousId) {
    req.csrfAnonymousId = csrfAnonymousId;
    return next();
  }

  const anonymousId = crypto.randomBytes(16).toString("hex");
  req.csrfAnonymousId = anonymousId;

  res.cookie("csrf_sid", anonymousId, {
    signed: true,
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
  });

  next();
});

app.use(doubleCsrfProtection);
app.use(csrfMiddleware);

app.get("/", function (req, res) {
  res.render("customer/product/all-products", { isAdmin: false });
});

app.get("/manage-products", function (req, res) {
  res.render("customer/product/all-products", { isAdmin: true });
});

app.get("/cart", function (req, res) {
  res.render("customer/cart/cart");
});

app.get("/orders", function (req, res) {
  res.render("customer/orders", { isAdmin: false });
});

app.get("/manage-orders", function (req, res) {
  res.render("customer/orders", { isAdmin: true });
});

app.get("/add-product", function (req, res) {
  res.render("customer/product/add-product");
});

app.post("/add-product", function (req, res) {
  console.log(req.body);
  res.render("customer/product/add-product");
});

app.get("/update-product", function (req, res) {
  res.render("customer/product/update-product");
});

app.post("/update-product", function (req, res) {
  console.log(req.body);
  res.render("customer/product/update-product");
});

app.get("/product/:id", function (req, res) {
  res.render("customer/product/product");
});

app.post("/product/:id", function (req, res) {
  console.log(req.params.id);
  res.render("product");
});

app.get("/404", function (req, res) {
  res.status(404).render("shared/404");
});

app.get("/500", function (req, res) {
  res.status(500).render("shared/500");
});

app.use(authRoutes);
app.use(errorMiddleware);

db.connectDB()
  .then(function () {
    app.listen(3000);
  })
  .catch((err) => console.error(err + "\nFailed to connect to database"));
