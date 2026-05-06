const productService = require('../services/productService');

async function listProducts(req, res, next) {
  try {
    const result = productService.getAll(req.query);
    res.json(result);
  } catch (err) { next(err); }
}

async function getProduct(req, res, next) {
  try {
    const product = productService.getById(req.params.productId);
    res.json(product);
  } catch (err) { next(err); }
}

module.exports = { listProducts, getProduct };
