const orderRepo = require('../repositories/orderRepository');
const customerRepo = require('../repositories/customerRepository');
const productRepo = require('../repositories/productRepository');

function getAll(query) {
  return orderRepo.findAll(query);
}

function getById(id) {
  const order = orderRepo.findById(id);
  if (!order) throw { status: 404, message: `Pedido con id ${id} no encontrado` };
  return order;
}

function create({ customerId, items }) {
  if (!customerId || !items || !Array.isArray(items) || items.length === 0) {
    throw { status: 400, message: 'Se requiere customerId y al menos un item' };
  }

  const customer = customerRepo.findById(customerId);
  if (!customer) throw { status: 404, message: `Cliente con id ${customerId} no encontrado` };

  for (const item of items) {
    if (!item.productId || !item.quantity || item.quantity < 1) {
      throw { status: 400, message: 'Cada item requiere productId y quantity >= 1' };
    }
    const product = productRepo.findById(item.productId);
    if (!product) throw { status: 404, message: `Producto con id ${item.productId} no encontrado` };
  }

  return orderRepo.create({ customerId, items });
}

function replace(id, body) {
  const exists = orderRepo.findById(id);
  if (!exists) throw { status: 404, message: `Pedido con id ${id} no encontrado` };

  const { customerId, orderDate, items } = body;
  if (!customerId || !items || !Array.isArray(items) || items.length === 0) {
    throw { status: 400, message: 'Body completo requerido: customerId e items' };
  }

  const customer = customerRepo.findById(customerId);
  if (!customer) throw { status: 404, message: `Cliente con id ${customerId} no encontrado` };

  for (const item of items) {
    const product = productRepo.findById(item.productId);
    if (!product) throw { status: 404, message: `Producto con id ${item.productId} no encontrado` };
  }

  return orderRepo.replace(id, { customerId, orderDate, items });
}

function patch(id, fields) {
  const exists = orderRepo.findById(id);
  if (!exists) throw { status: 404, message: `Pedido con id ${id} no encontrado` };

  if (fields.customerId) {
    const customer = customerRepo.findById(fields.customerId);
    if (!customer) throw { status: 404, message: `Cliente con id ${fields.customerId} no encontrado` };
  }

  return orderRepo.patch(id, fields);
}

function remove(id) {
  const deleted = orderRepo.remove(id);
  if (!deleted) throw { status: 404, message: `Pedido con id ${id} no encontrado` };
}

// ─── Items ───────────────────────────────────────────────────────────────────

function getItems(orderId) {
  getById(orderId); // Valida que el pedido exista
  return orderRepo.findItems(orderId);
}

function addItem(orderId, { productId, quantity }) {
  getById(orderId);
  if (!productId || !quantity || quantity < 1) {
    throw { status: 400, message: 'productId y quantity >= 1 son requeridos' };
  }
  const product = productRepo.findById(productId);
  if (!product) throw { status: 404, message: `Producto con id ${productId} no encontrado` };

  return orderRepo.addItem(orderId, { productId, quantity });
}

function patchItem(orderId, itemId, fields) {
  getById(orderId);
  if (fields.quantity !== undefined && fields.quantity < 1) {
    throw { status: 400, message: 'quantity debe ser >= 1' };
  }
  const updated = orderRepo.patchItem(orderId, itemId, fields);
  if (!updated) throw { status: 404, message: `Item con id ${itemId} no encontrado en el pedido ${orderId}` };
  return updated;
}

function removeItem(orderId, itemId) {
  getById(orderId);
  const deleted = orderRepo.removeItem(orderId, itemId);
  if (!deleted) throw { status: 404, message: `Item con id ${itemId} no encontrado en el pedido ${orderId}` };
}

module.exports = { getAll, getById, create, replace, patch, remove, getItems, addItem, patchItem, removeItem };
