// npm install uuid
const express = require("express");
const uuid = require("uuid");
const router = express.Router();

const {
  storeRestaurants,
  getStoredRestaurants,
} = require("../util/restaurant-data");

router.get("/restaurants", function (req, res) {
  const restaurant = req.body;
  const restaurants = getStoredRestaurants();
  res.render("restaurants", {
    numberOfRestaurants: restaurants.length,
    storedRestaurants: restaurants,
  });
});

router.get("/restaurants/:id", function (req, res) {
  const restaurantId = req.params.id;
  const restaurants = getStoredRestaurants();
  for (const restaurant of restaurants) {
    if (restaurant.id === restaurantId) {
      return res.render("restaurant-detail", { restaurant });
    }
  }
  res.status(404).render("404");
});

router.get("/recommend", function (req, res) {
  res.render("recommend");
});

router.post("/recommend", function (req, res) {
  const restaurant = req.body;
  restaurant.id = uuid.v4();
  const restaurants = getStoredRestaurants();
  restaurants.push(restaurant);
  storeRestaurants(restaurants);
  res.redirect("/confirm");
});

router.get("/confirm", function (req, res) {
  res.render("confirm");
});

module.exports = router;
