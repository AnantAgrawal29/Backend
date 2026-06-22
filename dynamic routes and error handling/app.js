const express = require("express");

// npm install uuid
const uuid = require("uuid");

const fs = require("fs");
const path = require("path");
const app = express();

// setting up dynamic templates - templating engine
// change .html files to .ejs filename extension

// <%= something %> is ejs syntax for ejs in ejs or html files and creating dynamic content. = is used for escaping content for user data or raw data

// <% something  { %> is for loops and condition statements
// <% } %> for ending conditional or iteration block

// <%- something %> is used for injecting ejs template, - is used to unescape or unhash any content provided inside this syntax

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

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
  const filePath = path.join(__dirname, "data", "restaurants.json");
  const fileData = JSON.parse(fs.readFileSync(filePath));
  res.render("restaurants", {
    numberOfRestaurants: fileData.length,
    storedRestaurants: fileData,
  });
});

app.get("/restaurants/:id", function (req, res) {
  const restaurantId = req.params.id;
  const filePath = path.join(__dirname, "data", "restaurants.json");

  const fileData = fs.readFileSync(filePath);
  const storedRestaurants = JSON.parse(fileData);

  for (const restaurant of storedRestaurants) {
    if (restaurant.id === restaurantId) {
      return res.render("restaurant-detail", { restaurant });
    }
  }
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

  const filePath = path.join(__dirname, "data", "restaurants.json");
  const fileData = JSON.parse(fs.readFileSync(filePath));
  fileData.push(restaurant);
  fs.writeFileSync(filePath, JSON.stringify(fileData));
  res.redirect("/confirm");
});

app.get("/confirm", function (req, res) {
  res.render("confirm");
});

app.listen(3000);
