const mongodb = require("mongodb");
const MongoClient = mongodb.MongoClient;
let database;
async function connect() {
  const client = await MongoClient.connect("mongodb://127.0.0.1:27017");
  database = client.db("blog");
}

function getDb() {
  if (!database) throw { message: "Database Connection not established!" };
  return database;
}

function getId(id) {
  return new mongodb.ObjectId(id);
}

module.exports = { connect, getDb, getId };
