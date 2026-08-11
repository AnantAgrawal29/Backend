function errorHandler(error, req, res, next) {
  console.error(error);
  if (error.code == 404) {
    res.redirect("/404");
    return;
  }
  res.redirect("/500");
}

module.exports = errorHandler;
