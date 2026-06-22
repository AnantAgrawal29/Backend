// npm install uuid
const uuid = require("uuid");

const fs = require("fs");
const path = require("path");

const {
  storeRestaurants,
  getStoredRestaurants,
} = require("./util/restaurant-data");

// npm install express
const express = require("express");
const app = express();

// setting up dynamic templates - templating engine
// change .html files to .ejs filename extension

// <%= something %> is ejs syntax for ejs in ejs or html files and creating dynamic content. = is used for escaping content for user data or raw data

// <% something  { %> is for loops and condition statements
// <% } %> for ending conditional or iteration block

// <%- something %> is used for injecting ejs template, - is used to unescape or unhash any content provided inside this syntax

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Middle Wares

// serving css and js files which are static files
// public - styles for css codes
// public - scripts for js codes
app.use(express.static("public"));

// for getting form data as json object
app.use(express.urlencoded({ extended: false }));

app.get("/", function (req, res) {
  res.render("index"); // omit file extension
});

app.get("/restaurants", function (req, res) {
  const restaurant = req.body;
  const restaurants = getStoredRestaurants();
  res.render("restaurants", {
    numberOfRestaurants: restaurants.length,
    storedRestaurants: restaurants,
  });
});

app.get("/restaurants/:id", function (req, res) {
  const restaurantId = req.params.id;
  const restaurants = getStoredRestaurants();
  for (const restaurant of restaurants) {
    if (restaurant.id === restaurantId) {
      return res.render("restaurant-detail", { restaurant });
    }
  }
  res.status(404).render("404");
});

app.get("/about", function (req, res) {
  res.render("about");
});

app.get("/recommend", function (req, res) {
  res.render("recommend");
});

app.post("/recommend", function (req, res) {
  const restaurant = req.body;
  restaurant.id = uuid.v4();
  const restaurants = getStoredRestaurants();
  restaurants.push(restaurant);
  storeRestaurants(restaurants);
  res.redirect("/confirm");
});

app.get("/confirm", function (req, res) {
  res.render("confirm");
});

app.use((req, res) => res.status(404).render("404"));

// error handling function
app.use(function (error, req, res, next) {
  res.status(500).render("500");
});

app.listen(3000);
