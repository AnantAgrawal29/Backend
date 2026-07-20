const path = require("path");
const express = require("express");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
// const session = require("express-session");
const app = express();

const authRoutes = require("./routes/auth.routes");
const db = require("./data/database");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));

app.use(
  session({
    secret: "foo",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: "mongodb://localhost:27017",
      dbName: "online-shop",
      autoRemove: "native",
    }),
    cookie: {
      maxAge: 24 * 60 * 60,
    },
  }),
);

app.get("/", function (req, res) {
  res.render("all-products", { isAdmin: false });
});

app.get("/manage-products", function (req, res) {
  res.render("all-products", { isAdmin: true });
});

app.get("/cart", function (req, res) {
  res.render("cart");
});

app.get("/orders", function (req, res) {
  res.render("orders", { isAdmin: false });
});

app.get("/manage-orders", function (req, res) {
  res.render("orders", { isAdmin: true });
});

app.get("/add-product", function (req, res) {
  res.render("add-product");
});

app.post("/add-product", function (req, res) {
  console.log(req.body);
  res.render("add-product");
});

app.get("/update-product", function (req, res) {
  res.render("update-product");
});

app.post("/update-product", function (req, res) {
  console.log(req.body);
  res.render("update-product");
});

app.get("/product/:id", function (req, res) {
  res.render("product");
});

app.post("/product/:id", function (req, res) {
  console.log(req.params.id);
  res.render("product");
});

app.get("/404", function (req, res) {
  res.status(404).render("404");
});

app.use(authRoutes);

app.use(function (error, req, res, next) {
  res.status(500).render("500");
});

db.connectDB().then(function () {
  app.listen(3000);
});
