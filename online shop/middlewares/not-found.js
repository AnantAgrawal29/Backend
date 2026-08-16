function notFoundUrl(req, res, next) {
  res.redirect("/404");
  next();
}

module.exports = notFoundUrl;
