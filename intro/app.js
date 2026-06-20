// npm init - for creating package.json file
// npm install express

// npm install nodemon --save-dev (dev dependency - used only when developing an application)(for restarting and adding changes automatically)

// inside package.json
// "scripts": {
//     "start": "nodemon app.js"
//   },

// npm start

const fs = require("fs"); // filesystem package
const path = require("path");
const express = require("express");
const { url } = require("node:inspector");
const app = express();
app.use(express.urlencoded({ extended: false }));

app.get("/", function (req, res) {
  res.send(
    `<form action='/store-user' method="POST"><label>Your Name: </label><input name='username' type='text'/><button type='submit'>Submit</button></form>`,
  );
});

app.get("/currenttime", function (req, res) {
  res.send(`<h1>${new Date().toDateString()}</h1>`);
});

app.post("/store-user", function (req, res) {
  const username = req.body.username;
  const filePath = path.join(__dirname, "data", "users.json");
  const fileData = fs.readFileSync(filePath);
  const existingUsers = JSON.parse(fileData);
  existingUsers.push(username);
  fs.writeFileSync(filePath, JSON.stringify(existingUsers));
  res.send("<h1>User successfully stored</h1>");
});

app.get("/users", function (req, res) {
  const filePath = path.join(__dirname, "data", "users.json");
  const fileData = fs.readFileSync(filePath);
  const existingUsers = JSON.parse(fileData);
  let responseData = "<ul>";
  responseData += existingUsers.reduce(
    (acc, user) => acc + `<li>${user}</li>`,
    "",
  );
  +"</ul>";
  res.send(responseData);
});

app.listen(3000);
