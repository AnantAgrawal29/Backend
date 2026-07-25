const path = require("path");
const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const { MongoStore } = require("connect-mongo");

const { SESSION_SECRET, MONGO_URI, COOKIE_SECRET } = require("./config/config");

// Database
const db = require("./data/database");

// Routes
const authRoutes = require("./routes/auth.routes");
const productRoutes = require("./routes/products.routes");
const baseRoutes = require("./routes/base.routes");

// Middlewares
const {
  generateCsrf_Token,
  ensureAnonymousCsrfId,
  doubleCsrfProtection,
} = require("./middlewares/csrf.token");

const errorMiddleware = require("./middlewares/error-handler");
const checkAuthStatus = require("./middlewares/check-auth");

const app = express();

// Template Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static file hosting and url parsing
app.use(express.static("public"));
app.use(express.json()); // for api calls
app.use(express.urlencoded({ extended: false })); // for form data

// Creating Session Config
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
app.use(ensureAnonymousCsrfId);
app.use(doubleCsrfProtection);
app.use(generateCsrf_Token);

app.use(checkAuthStatus);

app.use(baseRoutes);
app.use(productRoutes);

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

app.use(authRoutes);
app.use(errorMiddleware);

db.connectDB()
  .then(function () {
    app.listen(3000);
  })
  .catch((err) => console.error(err + "\nFailed to connect to database"));
