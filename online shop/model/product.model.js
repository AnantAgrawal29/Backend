const { ObjectId } = require("mongodb");
const db = require("../data/database");

class Product {
  constructor(productData) {
    this.title = productData.title;
    this.summary = productData.summary;
    this.price = +productData.price;
    this.description = productData.description;
    this.image = productData.image;
    this.updateImageData();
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
    return new Product(product);
  }

  static async findAll() {
    const products = await db.getDB().collection("products").find().toArray();
    return products.map((product) => new Product(product));
  }

  remove() {
    let prodId;
    try {
      prodId = new ObjectId(this.id);
    } catch (error) {
      error.code = 404;
      throw error;
    }
    return db.getDB().collection("products").deleteOne({ _id: prodId });
  }

  updateImageData() {
    this.imagePath = `product-data/images/${this.image}`;
    this.imageUrl = `/products/assets/images/${this.image}`;
  }

  async save() {
    const productData = {
      title: this.title,
      summary: this.summary,
      price: this.price,
      description: this.description,
      image: this.image,
    };

    if (this.id) {
      let id;
      try {
        id = new ObjectId(this.id);
      } catch (error) {
        error.code = 404;
        throw error;
      }

      if (!this.image) {
        delete productData.image;
      }

      await db.getDB().collection("products").updateOne(
        { _id: id },
        {
          $set: productData,
        },
      );
    } else {
      await db.getDB().collection("products").insertOne(productData);
    }
  }

  replaceImage(newImage) {
    this.image = newImage;
    this.updateImageData();
  }

  static async findMultiple(ids) {
    const productIds = ids.map((id) => new ObjectId(id));
    const products = await db
      .getDB()
      .collection("products")
      .find({ _id: { $in: productIds } })
      .toArray();
    return products.map((prodDoc) => new Product(prodDoc));
  }
}

module.exports = Product;
