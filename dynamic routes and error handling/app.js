// npm install express
const express = require("express");
const path = require("path");
const app = express();
const defaultRoutes = require("./routes/default");
const restaurantRoutes = require("./routes/restaurants");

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

// middleware for all incoming routes in different files
app.use("/", defaultRoutes);
app.use("/", restaurantRoutes);

app.use((req, res) => res.status(404).render("404"));

// error handling function
app.use(function (error, req, res, next) {
  res.status(500).render("500");
});

app.listen(3000);
