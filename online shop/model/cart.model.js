const { ObjectId } = require("mongodb");
const db = require("../data/database");

class Cart {
  constructor(items = [], totalQuantity = 0, totalPrice = 0) {
    this.items = items;
    this.totalQuantity = totalQuantity;
    this.totalPrice = totalPrice;
  }

  static async getItems() {
    const items = await db.getDB().collection("cart").find().toArray();
    return items;
  }

  addItem(product) {
    const cartItem = {
      product,
      quantity: 1,
      totalPrice: product.price,
    };

    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      if (item.id === product.id) {
        cartItem.quantity += 1;
        cartItem.totalPrice += product.price;
        this.items[i] = cartItem;
        this.totalQuantity++;
        this.totalPrice += product.price;
        return;
      }
    }

    this.items.push(cartItem);
  }
}

module.exports = Cart;
