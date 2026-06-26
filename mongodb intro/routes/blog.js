const express = require("express");
const router = express.Router();
const db = require("../data/database");

router.get("/", function (req, res) {
  res.redirect("/posts");
});

router.get("/posts", async function (req, res) {
  const posts = await db.getDb().collection("posts").find().toArray();
  res.render("posts-list", { posts });
});

router.get("/new-post", async function (req, res) {
  const authors = await db.getDb().collection("authors").find().toArray();
  res.render("create-post", { authors });
});

router.post("/posts", async function (req, res) {
  const id = db.getId(req.body.author);
  const author = await db.getDb().collection("authors").findOne({ _id: id });

  const newPost = {
    title: req.body.title,
    summary: req.body.summary,
    body: req.body.content,
    date: new Date().toISOString(),
    author: {
      id,
      name: author.name,
      email: author.email,
    },
  };
  await db.getDb().collection("posts").insertOne(newPost);
  res.redirect("/posts");
});

router.get("/posts/:id", async function (req, res) {
  const id = db.getId(req.params.id);
  const post = await db.getDb().collection("posts").findOne({ _id: id });

  if (!post || !id) return res.status(404).render("404");

  post.humanReadableDate = new Date(post.date).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    year: "numeric",
    month: "long",
  });

  res.render("post-detail", { post });
});

router.get("/posts/:id/edit", async function (req, res) {
  const id = db.getId(req.params.id);
  const post = await db.getDb().collection("posts").findOne({ _id: id });
  if (!post || !id) return res.status(404).render("404");
  res.render("update-post", { post });
});

router.post("/posts/:id/edit", async function (req, res) {
  const id = db.getId(req.params.id);
  const post = await db.getDb().collection("posts").findOne({ _id: id });
  await db
    .getDb()
    .collection("posts")
    .updateOne(
      { _id: id },
      {
        $set: {
          title: req.body.title,
          summary: req.body.summary,
          body: req.body.content,
          date: new Date().toISOString(),
        },
      },
    );
  res.redirect("/posts");
});

router.post("/posts/:id/delete", async function (req, res) {
  const id = db.getId(req.params.id);
  await db.getDb().collection("posts").deleteOne({ _id: id });
  res.redirect("/posts");
});

module.exports = router;
