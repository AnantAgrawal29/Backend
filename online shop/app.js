const path = require("path");
const express = require("express");
// const session = require("express-session");
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));

app.get("/", function (req, res) {
  res.render("all-products", { isAdmin: false });
});

app.get("/manage-products", function (req, res) {
  res.render("all-products", { isAdmin: true });
});

app.get("/login", function (req, res) {
  res.render("login");
});

app.post("/login", function (req, res) {
  res.render("login");
});

app.get("/signup", function (req, res) {
  res.render("signup");
});

app.post("/signup", function (req, res) {
  res.render("signup");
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
  res.render("add-product", { heading: "Add new Product" });
});

app.get("/update-product", function (req, res) {
  res.render("add-product", { heading: "Update Product" });
});

app.get("/product/:id", function (req, res) {
  res.render("product");
});

app.get("/404", function (req, res) {
  res.status(404).render("404");
});

app.get("/500", function (req, res) {
  res.status(500).render("500");
});

app.use(function (error, req, res, next) {
  res.render("500");
});

app.listen(3000);
