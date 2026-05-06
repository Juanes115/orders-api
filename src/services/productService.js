const productRepo = require('../repositories/productRepository');

function getAll(query) {
  return productRepo.findAll(query);
}

function getById(id) {
  const product = productRepo.findById(id);
  if (!product) throw { status: 404, message: `Producto con id ${id} no encontrado` };
  return product;
}

module.exports = { getAll, getById };
