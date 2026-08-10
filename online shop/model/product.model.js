const { ObjectId } = require("mongodb");
const db = require("../data/database");

class Product {
  constructor(productData) {
    this.title = productData.title;
    this.summary = productData.summary;
    this.price = +productData.price;
    this.description = productData.description;
    this.image = productData.image;
    this.imagePath = `product-data/images/${productData.image}`;
    this.imageUrl = `/products/assets/images/${productData.image}`;
    if (productData._id) this.id = productData._id.toString();
  }

  static async findById(productId) {
    let id;
    try {
      id = new ObjectId(productId);
    } catch (error) {
      error.code = 404;
      throw error;
    }
    const product = await db
      .getDB()
      .collection("products")
      .findOne({ _id: id });
    if (!product) {
      const error = new Error("Could not find the product with provided id!");
      error.code = 404;
      throw error;
    }
    return product;
  }

  static async findAll() {
    const products = await db.getDB().collection("products").find().toArray();
    return products.map((product) => new Product(product));
  }

  static async remove(productId) {
    let prodId;
    try {
      prodId = new ObjectId(productId);
    } catch (error) {
      error.code = 404;
      throw error;
    }

    try {
      await db.getDB().collection("products").deleteOne({ _id: prodId });
    } catch (err) {
      throw err;
    }
  }

  async save() {
    await db.getDB().collection("products").insertOne({
      title: this.title,
      summary: this.summary,
      price: this.price,
      description: this.description,
      image: this.image,
    });
  }
}

module.exports = Product;
