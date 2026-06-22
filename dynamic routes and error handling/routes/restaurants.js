// npm install uuid
const express = require("express");
const uuid = require("uuid");
const router = express.Router();

const {
  storeRestaurants,
  getStoredRestaurants,
} = require("../util/restaurant-data");

router.get("/restaurants", function (req, res) {
  // Query parameters on the other hand are optional and you typically don't use them for determining which route should be executed - instead they can be used for attaching extra information to a loaded route / URL.
  let order = req.query?.order;
  let nextOrder = "desc";

  if (order !== "asc" && order !== "desc") order = "asc";

  if (order === "desc") nextOrder = "asc";

  const restaurants = getStoredRestaurants();

  restaurants.sort(function (resA, resB) {
    if (
      (order === "asc" && resA.name > resB.name) ||
      (order === "desc" && resA.name < resB.name)
    )
      return 1;
    return -1;
  });

  res.render("restaurants", {
    numberOfRestaurants: restaurants.length,
    storedRestaurants: restaurants,
    nextOrder,
  });
});

// Route parameters are used to determine which route should become active and then they can be parsed inside of the route to get the concrete value for the route parameter (e.g. a restaurant id).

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
