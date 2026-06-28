const path = require("path");
const express = require("express");

// creating an express session
const session = require("express-session");
// connecting it to the local mongodb database
const MongoDBStore = require("connect-mongodb-session")(session);

const db = require("./data/database");
const demoRoutes = require("./routes/demo");

const app = express();
// creating location of our mongodb database
const store = new MongoDBStore({
  uri: "mongodb://127.0.0.1:27017",
  databaseName: "auth-demo",
  collection: "sessions",
});
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static("public"));
app.use(express.urlencoded({ extended: false }));
app.use(
  session({
    secret: "super-secret", // used for securing the session
    resave: false,
    // This will simply influence that a session is only updated in the database
    // if the data in it is really changed. If that would be set to true,
    // a new session would be stored in the database for every incoming request
    saveUninitialized: false,
    // set this to false so that a session is really only stored in the database or wherever we wanna save it
    // once we have some data in it. That data could be that authentication flag
    store: store, // to point to the location where the session will be stored
    // cookie: {
    //   maxAge: 24*60*60 // to set time at which session and cookie will expire
    // }
  }),
);
app.use(demoRoutes);

app.use(function (error, req, res, next) {
  res.render("500");
});

db.connectToDatabase().then(function () {
  app.listen(3000);
});
