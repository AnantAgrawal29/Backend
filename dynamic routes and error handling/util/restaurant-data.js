const fs = require("fs");
const path = require("path");
const filePath = path.join(__dirname, "..", "data", "restaurants.json");

function getStoredRestaurants() {
  const fileData = fs.readFileSync(filePath);
  return JSON.parse(fileData);
}

function storeRestaurants(storedRestaurants) {
  fs.writeFileSync(filePath, JSON.stringify(storedRestaurants));
}

module.exports = {
  getStoredRestaurants,
  storeRestaurants,
};
