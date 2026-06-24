const express = require("express");
const db = require("../data/database");
const router = express.Router();

router.get("/", function (req, res) {
  res.redirect("/posts");
});

router.get("/posts", async function (req, res) {
  const [posts] = await db.query(
    "select posts.*, authors.name as author_name from posts inner join authors on posts.author_id = authors.id",
  );
  res.render("posts-list", { posts });
});

router.get("/new-post", async function (req, res) {
  const [authors] = await db.query("SELECT * FROM authors");
  res.render("create-post", { authors });
});

router.post("/posts", async function (req, res) {
  const data = req.body;
  await db.query(
    `insert into posts (title, summary, body, author_id) values (?, ?, ?, ?)`,
    [data.title, data.summary, data.content, data.author],
  );
  res.redirect("/posts");
});

router.get("/posts/:id", async function (req, res) {
  const id = req.params.id;
  const [posts] = await db.query(
    "select posts.*, authors.name as author_name, authors.email as author_email from posts inner join authors on posts.author_id = authors.id where posts.id = ?",
    [id],
  );

  if (!posts || posts.length === 0) return res.status(404).render("404");

  const postData = {
    ...posts[0],
    date: posts[0].date.toISOString(),
    human_readable_date: posts[0].date.toLocaleDateString("en-US", {
      year: "numeric",
      weekday: "long",
      month: "long",
      day: "numeric",
    }),
  };

  res.render("post-detail", { post: postData });
});

router.get("/posts/:id/edit", async function (req, res) {
  const id = req.params.id;
  const [posts] = await db.query(
    "select posts.*, authors.name as author_name, authors.email as author_email from posts inner join authors on posts.author_id = authors.id where posts.id = ?",
    [id],
  );
  if (!posts || posts.length === 0) return res.status(404).render("404");
  res.render("update-post", { post: posts[0] });
});

router.post("/posts/:id/edit", async function (req, res) {
  const id = req.params.id;
  const data = req.body;
  await db.query(
    "update posts set title = ?, summary = ?, body = ? where id = ?",
    [data.title, data.summary, data.content, id],
  );
  res.redirect("/posts");
});

router.post("/posts/:id/delete", async function (req, res) {
  const id = req.params.id;
  await db.query("delete from posts where id = ?", [id]);
  res.redirect("/posts");
});

module.exports = router;
