const Product = require("../model/product.model");

async function getProducts(req, res) {
  const products = await Product.findAll();
  if (req.session.isAdmin) return res.redirect("/admin/products");
  res.render("customer/products/all-products", { products });
}

async function getProductById(req, res, next) {
  let product;
  try {
    product = await Product.findById(req.params.id);
  } catch (error) {
    next(error);
  }
  res.render("customer/products/product", { product });
}

module.exports = {
  getProducts,
  getProductById,
};
