const { ObjectId } = require("mongodb");
const db = require("../data/database");

class Order {
  constructor(cart, userData, status = "pending", date, orderId) {
    this.productData = cart;
    this.userData = userData;
    this.status = status;
    this.date = new Date(date);
    if (this.date)
      this.formattedDate = this.date.toLocaleDateString("en-US", {
        weekday: "short",
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    this.id = orderId;
  }

  static async findAll() {
    const orders = await db
      .getDB()
      .collection("orders")
      .find()
      .sort({ _id: -1 })
      .toArray();
    return this.transformOrderDocuments(orders);
  }

  static transformOrderDocuments(orders) {
    return orders.map(this.transferOrderDocument);
  }

  static transferOrderDocument(order) {
    return new Order(
      order.productData,
      order.userData,
      order.status,
      order.date,
      order._id,
    );
  }

  static async findAllForUser(userId) {
    const uid = new ObjectId(userId);
    const orders = await db
      .getDB()
      .collection("orders")
      .find({ "userData._id": uid })
      .sort({ _id: -1 })
      .toArray();

    return this.transformOrderDocuments(orders);
  }

  static async findById(orderId) {
    const id = new ObjectId(orderId);
    const order = await db.getDB().collection("orders").findOne({ _id: id });
    return this.transferOrderDocument(order);
  }

  save() {
    if (this.id) {
      // Updating data
      const orderId = new ObjectId(this.id);
      return db
        .getDB()
        .collection("orders")
        .updateOne({ _id: orderId }, { $set: { status: this.status } });
    } else {
      // Stroring new data
      const orderDoc = {
        userData: this.userData,
        productData: this.productData,
        date: new Date(),
        status: this.status,
      };

      return db.getDB().collection("orders").insertOne(orderDoc);
    }
  }
}

module.exports = Order;
