const { doubleCsrf } = require("csrf-csrf");
const { CSRF_SECRET } = require("../config/config");
const crypto = require("crypto");

const {
  invalidCsrfTokenError, // This is just for convenience if you plan on making your own middleware.
  generateCsrfToken, // Use this in your routes to provide a CSRF token.
  validateRequest, // Also a convenience if you plan on making your own middleware.
  doubleCsrfProtection, // This is the default CSRF protection middleware.
} = doubleCsrf({
  // below string generated from node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  // take the secret from here to a .env file before publishing -
  // check csrf-token-protection.js in root folder
  getSecret: (req) => CSRF_SECRET,
  getSessionIdentifier: (req) => req.csrfAnonymousId, // bind CSRF to a signed anonymous cookie
  getCsrfTokenFromRequest: (req) => req.body?._csrf || req.query?._csrf,
  cookieName: "token",
  cookieOptions: {
    sameSite: "lax",
    secure: false,
    httpOnly: true,
    path: "/",
  },
});

function generateCsrf_Token(req, res, next) {
  res.locals.csrfToken = generateCsrfToken(req, res);
  next();
}

function ensureAnonymousCsrfId(req, res, next) {
  const csrfAnonymousId = req.signedCookies.csrf_sid;

  if (csrfAnonymousId) {
    req.csrfAnonymousId = csrfAnonymousId;
    return next();
  }

  const anonymousId = crypto.randomBytes(16).toString("hex");
  req.csrfAnonymousId = anonymousId;

  res.cookie("csrf_sid", anonymousId, {
    signed: true,
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
  });

  next();
}

module.exports = {
  generateCsrf_Token,
  ensureAnonymousCsrfId,
  doubleCsrfProtection,
};
