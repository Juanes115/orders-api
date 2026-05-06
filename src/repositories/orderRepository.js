const db = require('../data/database');

// ─── Helpers ────────────────────────────────────────────────────────────────

function enrichOrder(order) {
  const customer = db.customers.find((c) => c.id === order.customerId);
  const items = db.orderItems
    .filter((i) => i.orderId === order.id)
    .map((item) => {
      const product = db.products.find((p) => p.id === item.productId);
      const supplier = product
        ? db.suppliers.find((s) => s.id === product.supplierId)
        : null;
      return { ...item, product: product ? { ...product, supplier } : null };
    });
  return { ...order, customer, items };
}

function recalcTotal(orderId) {
  const items = db.orderItems.filter((i) => i.orderId === orderId);
  const total = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const order = db.orders.find((o) => o.id === orderId);
  if (order) order.totalAmount = Math.round(total * 100) / 100;
}

// ─── Orders ─────────────────────────────────────────────────────────────────

function findAll({ page = 1, limit = 10, customerId, dateFrom, dateTo, sort } = {}) {
  let result = [...db.orders];

  if (customerId) result = result.filter((o) => o.customerId === Number(customerId));
  if (dateFrom) result = result.filter((o) => new Date(o.orderDate) >= new Date(dateFrom));
  if (dateTo) result = result.filter((o) => new Date(o.orderDate) <= new Date(dateTo));

  if (sort) {
    const [field, dir] = sort.split(':');
    result.sort((a, b) => {
      const aVal = a[field], bVal = b[field];
      if (aVal < bVal) return dir === 'desc' ? 1 : -1;
      if (aVal > bVal) return dir === 'desc' ? -1 : 1;
      return 0;
    });
  }

  const total = result.length;
  const pageNum = Number(page);
  const limitNum = Number(limit);
  const offset = (pageNum - 1) * limitNum;
  const data = result.slice(offset, offset + limitNum).map(enrichOrder);

  return {
    data,
    meta: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum),
    },
  };
}

function findById(id) {
  const order = db.orders.find((o) => o.id === Number(id));
  if (!order) return null;
  return enrichOrder(order);
}

function create({ customerId, items }) {
  const newOrder = {
    id: db.getNextOrderId(),
    orderNumber: `ORD-${1000 + db.orders.length + 1}`,
    orderDate: new Date().toISOString(),
    totalAmount: 0,
    customerId: Number(customerId),
  };
  db.orders.push(newOrder);

  items.forEach(({ productId, quantity }) => {
    const product = db.products.find((p) => p.id === Number(productId));
    db.orderItems.push({
      id: db.getNextItemId(),
      orderId: newOrder.id,
      productId: Number(productId),
      unitPrice: product.unitPrice,
      quantity: Number(quantity),
    });
  });

  recalcTotal(newOrder.id);
  return enrichOrder(newOrder);
}

function replace(id, { customerId, orderDate, items }) {
  const idx = db.orders.findIndex((o) => o.id === Number(id));
  if (idx === -1) return null;

  db.orders[idx] = {
    ...db.orders[idx],
    customerId: Number(customerId),
    orderDate: orderDate || db.orders[idx].orderDate,
  };

  // Reemplazar items
  db.orderItems = db.orderItems.filter((i) => i.orderId !== Number(id));
  items.forEach(({ productId, quantity, unitPrice }) => {
    const product = db.products.find((p) => p.id === Number(productId));
    db.orderItems.push({
      id: db.getNextItemId(),
      orderId: Number(id),
      productId: Number(productId),
      unitPrice: unitPrice ?? product.unitPrice,
      quantity: Number(quantity),
    });
  });

  recalcTotal(Number(id));
  return enrichOrder(db.orders[idx]);
}

function patch(id, fields) {
  const order = db.orders.find((o) => o.id === Number(id));
  if (!order) return null;
  if (fields.customerId !== undefined) order.customerId = Number(fields.customerId);
  if (fields.orderDate !== undefined) order.orderDate = fields.orderDate;
  return enrichOrder(order);
}

function remove(id) {
  const idx = db.orders.findIndex((o) => o.id === Number(id));
  if (idx === -1) return false;
  db.orders.splice(idx, 1);
  db.orderItems = db.orderItems.filter((i) => i.orderId !== Number(id));
  return true;
}

// ─── Order Items ─────────────────────────────────────────────────────────────

function findItems(orderId) {
  return db.orderItems
    .filter((i) => i.orderId === Number(orderId))
    .map((item) => {
      const product = db.products.find((p) => p.id === item.productId);
      const supplier = product ? db.suppliers.find((s) => s.id === product.supplierId) : null;
      return { ...item, product: product ? { ...product, supplier } : null };
    });
}

function addItem(orderId, { productId, quantity, unitPrice }) {
  const product = db.products.find((p) => p.id === Number(productId));
  const item = {
    id: db.getNextItemId(),
    orderId: Number(orderId),
    productId: Number(productId),
    unitPrice: unitPrice ?? product.unitPrice,
    quantity: Number(quantity),
  };
  db.orderItems.push(item);
  recalcTotal(Number(orderId));
  const supplier = db.suppliers.find((s) => s.id === product.supplierId);
  return { ...item, product: { ...product, supplier } };
}

function patchItem(orderId, itemId, fields) {
  const item = db.orderItems.find(
    (i) => i.orderId === Number(orderId) && i.id === Number(itemId)
  );
  if (!item) return null;
  if (fields.quantity !== undefined) item.quantity = Number(fields.quantity);
  if (fields.unitPrice !== undefined) item.unitPrice = Number(fields.unitPrice);
  recalcTotal(Number(orderId));
  return item;
}

function removeItem(orderId, itemId) {
  const idx = db.orderItems.findIndex(
    (i) => i.orderId === Number(orderId) && i.id === Number(itemId)
  );
  if (idx === -1) return false;
  db.orderItems.splice(idx, 1);
  recalcTotal(Number(orderId));
  return true;
}

module.exports = {
  findAll,
  findById,
  create,
  replace,
  patch,
  remove,
  findItems,
  addItem,
  patchItem,
  removeItem,
  recalcTotal,
};
