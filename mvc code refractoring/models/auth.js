const db = require("../data/database");
const { ObjectId } = require("mongodb");

class Auth {
  constructor(email, password, confirmEmail) {
    this.email = email;
    this.password = password;
    if (confirmEmail) this.confirmEmail = confirmEmail;
  }

  static async fetch(enteredEmail) {
    const result = await db
      .getDb()
      .collection("users")
      .findOne({ email: enteredEmail });
    return result;
  }

  async save() {
    const result = await db.getDb().collection("users").insertOne({
      email: this.email,
      password: this.password,
    });
    return result;
  }
}

module.exports = Auth;
