const express = require("express");
const mongodb = require("mongodb");
const db = require("../data/database");
const { guardRoute } = require("../middlewares/auth-protection");

// blog model
const Post = require("../models/post");

// blog controller
const {
  getHome,
  getAdmin,
  getPost,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/post-controllers");

const ObjectId = mongodb.ObjectId;
const router = express.Router();

router.get("/", getHome);

router.use(guardRoute);

router.get("/admin", getAdmin);

router.get("/posts/:id/edit", getPost);

router.post("/posts", createPost);

router.post("/posts/:id/edit", updatePost);

router.post("/posts/:id/delete", deletePost);

module.exports = router;
