const orderService = require('../services/orderService');

// GET /api/v1/orders
async function listOrders(req, res, next) {
  try {
    const result = orderService.getAll(req.query);
    res.json(result);
  } catch (err) { next(err); }
}




// GET /api/v1/orders/:orderId
async function getOrder(req, res, next) {
  try {
    const order = orderService.getById(req.params.orderId);
    res.json(order);
  } catch (err) { next(err); }
}

// POST /api/v1/orders
async function createOrder(req, res, next) {
  try {
    const order = orderService.create(req.body);
    res.status(201).json(order);
  } catch (err) { next(err); }
}

// PUT /api/v1/orders/:orderId
async function replaceOrder(req, res, next) {
  try {
    const order = orderService.replace(req.params.orderId, req.body);
    res.json(order);
  } catch (err) { next(err); }
}

// PATCH /api/v1/orders/:orderId
async function patchOrder(req, res, next) {
  try {
    const order = orderService.patch(req.params.orderId, req.body);
    res.json(order);
  } catch (err) { next(err); }
}

// DELETE /api/v1/orders/:orderId
async function deleteOrder(req, res, next) {
  try {
    orderService.remove(req.params.orderId);
    res.status(204).send();
  } catch (err) { next(err); }
}

// GET /api/v1/orders/:orderId/items
async function listItems(req, res, next) {
  try {
    const items = orderService.getItems(req.params.orderId);
    res.json(items);
  } catch (err) { next(err); }
}

// POST /api/v1/orders/:orderId/items
async function addItem(req, res, next) {
  try {
    const item = orderService.addItem(req.params.orderId, req.body);
    res.status(201).json(item);
  } catch (err) { next(err); }
}

// PATCH /api/v1/orders/:orderId/items/:itemId
async function patchItem(req, res, next) {
  try {
    const item = orderService.patchItem(req.params.orderId, req.params.itemId, req.body);
    res.json(item);
  } catch (err) { next(err); }
}

// DELETE /api/v1/orders/:orderId/items/:itemId
async function deleteItem(req, res, next) {
  try {
    orderService.removeItem(req.params.orderId, req.params.itemId);
    res.status(204).send();
  } catch (err) { next(err); }
}

module.exports = {
  listOrders, getOrder, createOrder, replaceOrder, patchOrder, deleteOrder,
  listItems, addItem, patchItem, deleteItem,
};


// CODESPACE