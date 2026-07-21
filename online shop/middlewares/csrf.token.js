function token(req, res, next) {
  res.locals.csrfToken = req.csrfToken();
  next();
}

module.exports = token;
