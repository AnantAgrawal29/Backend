function getProducts(req, res) {
  res.render("admin/products/all-products");
}

function getNewProduct(req, res) {
  res.render("admin/products/new-product");
}

function getUpdateProduct(req, res) {
  res.render("admin/products/update-product");
}

function addNewProduct(req, res) {
  console.log(req.body);
  res.render("admin/products/new-product");
}

function updateProduct(req, res) {
  console.log(req.body);
  res.render("admin/products/update-product");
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
};
