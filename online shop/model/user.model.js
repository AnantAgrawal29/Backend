const { ObjectId } = require("mongodb");
const db = require("../data/database");
const bcrypt = require("bcryptjs");

class User {
  constructor(email, password, fullname, street, postalCode, city) {
    this.email = email;
    this.password = password;
    this.name = fullname;
    this.address = {
      street,
      postalCode,
      city,
    };
  }

  static async getUserById(userId) {
    const uid = new ObjectId(userId);
    if (!uid) return;
    return db
      .getDB()
      .collection("users")
      .findOne({ _id: uid }, { projection: { password: 0 } });
  }

  async getUserWithSameEmail() {
    return db.getDB().collection("users").findOne({ email: this.email });
  }

  async signup() {
    const hashedPassword = await bcrypt.hash(this.password, 12);
    await db.getDB().collection("users").insertOne({
      email: this.email,
      password: hashedPassword,
      name: this.name,
      address: this.address,
    });
  }

  async hasMatchingPassword(hashedPassword) {
    return bcrypt.compare(this.password, hashedPassword);
  }
}

module.exports = User;
