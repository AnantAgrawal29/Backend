const { ObjectId } = require("mongodb");
const Product = require("../model/product.model");

async function getProducts(req, res, next) {
  let products;
  try {
    products = await Product.findAll();
  } catch (error) {
    return next(error);
  }
  res.render("admin/products/all-products", { products });
}

function getNewProduct(req, res) {
  res.render("admin/products/new-product", { product: {} });
}

async function getUpdateProduct(req, res, next) {
  let product;
  try {
    product = await Product.findById(req.params.id);
  } catch (error) {
    next(error);
    return;
  }
  const prod = new Product(product);
  res.render("admin/products/update-product", { product: prod });
}

async function addNewProduct(req, res, next) {
  const productData = req.body;
  const fileData = req.file;
  const product = new Product({
    title: productData.title,
    summary: productData.summary,
    price: productData.price,
    description: productData.description,
    image: fileData.filename,
  });

  try {
    await product.save();
  } catch (error) {
    next(error);
    return;
  }
  res.redirect("/admin/products");
}

async function updateProduct(req, res, next) {
  const product = new Product({
    _id: req.params.id,
    title: req.body.title,
    price: req.body.price,
    summary: req.body.summary,
    description: req.body.description,
  });

  if (req.file) {
    product.replaceImage(req.file.filename);
  }

  try {
    await product.save();
  } catch (error) {
    next(error);
    return;
  }
  res.redirect("/admin/products");
}

async function deleteProduct(req, res, next) {
  let product;
  try {
    product = await Product.findById(req.params.id);
    await product.remove();
  } catch (error) {
    next(error);
    return;
  }

  res.redirect("/admin/products");
}

function getOrders(req, res) {
  res.render("admin/orders");
}

module.exports = {
  getProducts,
  getNewProduct,
  getUpdateProduct,
  getOrders,
  addNewProduct,
  updateProduct,
  deleteProduct,
};
