function getSignup(req, res) {
  res.render("customer/auth/signup");
}

function getLogin(req, res) {
  res.render("customer/auth/login");
}

function signup(req, res) {
  const data = req.body;
  console.log(data);
  res.render("signup");
}

function login(req, res) {
  const data = req.body;
  console.log(data);
  res.render("login");
}

module.exports = {
  getSignup,
  getLogin,
  signup,
  login,
};
