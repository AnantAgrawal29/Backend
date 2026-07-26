function isEmpty(value) {
  return !value || value.trim() === "";
}

function userCredentialsAreValid(email, password) {
  return email && email.includes("@") && password && password.trim().length > 5;
}

function emailIsConfirmed(email, confirmEmail) {
  return email === confirmEmail && confirmEmail;
}

function userDetailsAreValid(
  email,
  password,
  name,
  street,
  postalCode,
  city,
  confirmEmail,
) {
  return (
    emailIsConfirmed(email, confirmEmail) &&
    userCredentialsAreValid(email, password) &&
    !isEmpty(name) &&
    !isEmpty(street) &&
    !isEmpty(postalCode) &&
    !isEmpty(city)
  );
}

module.exports = {
  userDetailsAreValid,
};
