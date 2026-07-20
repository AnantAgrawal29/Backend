const mongodb = require("mongodb");
const MongoClient = mongodb.MongoClient;

let database;

async function connectDB() {
  const client = await MongoClient.connect("mongodb://localhost:27017");
  database = client.db("online-shop");
}

function getDB() {
  if (!database) throw { message: "You must connect first!" };
  return database;
}

module.exports = {
  connectDB,
  getDB,
};
