const path = require("path");
const express = require("express");

// creating an express session
const session = require("express-session");
// connecting it to the local mongodb database
const MongoDBStore = require("connect-mongodb-session")(session);

const db = require("./data/database");
const demoRoutes = require("./routes/demo");
const { ObjectId } = require("mongodb");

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

app.use(async function (req, res, next) {
  const user = req.session.user;
  const isAuth = req.session.isAuthenticated;

  if (!user || !isAuth) return next(); // next function tells express to move to next middleware function

  const userDoc = await db
    .getDb()
    .collection("users")
    .findOne({ _id: ObjectId.createFromHexString(user.id) });
  const isAdmin = userDoc.isAdmin;

  res.locals.isAuth = isAuth; // stores data for a single request response cycle stored in response
  res.locals.isAdmin = isAdmin; // autmatically passed to all the ejs templates where you can use locals object
  // check views/includes/header.ejs

  next();
});
app.use(demoRoutes);

app.use(function (error, req, res, next) {
  res.render("500");
});

db.connectToDatabase().then(function () {
  app.listen(3000);
});
