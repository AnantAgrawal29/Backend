function errorHandler(error, req, res, next) {
  console.error(error);
  res.redirect("/500");
}

module.exports = errorHandler;
