const fs = require('fs');
const path = require('path');

// Cargamos el JSON como base de datos en memoria
const rawData = fs.readFileSync(path.join(__dirname, 'orders.json'), 'utf-8');
const ordersRaw = JSON.parse(rawData);

// ─────────────────────────────────────────────
//  Extraemos colecciones independientes
// ─────────────────────────────────────────────
const customers = [];
const products = [];
const suppliers = [];
let orderItems = [];
let orders = [];

const seenCustomers = new Set();
const seenProducts = new Set();
const seenSuppliers = new Set();

ordersRaw.forEach((order) => {
  // Clientes
  if (!seenCustomers.has(order.customer.id)) {
    customers.push({ ...order.customer });
    seenCustomers.add(order.customer.id);
  }

  // Items y productos/proveedores
  order.items.forEach((item) => {
    const { supplier, ...productData } = item.product;

    if (!seenSuppliers.has(supplier.id)) {
      suppliers.push({ ...supplier });
      seenSuppliers.add(supplier.id);
    }

    if (!seenProducts.has(productData.id)) {
      products.push({ ...productData, supplierId: supplier.id });
      seenProducts.add(productData.id);
    }

    orderItems.push({
      id: item.id,
      orderId: order.id,
      productId: productData.id,
      unitPrice: item.unitPrice,
      quantity: item.quantity,
    });
  });

  orders.push({
    id: order.id,
    orderNumber: order.orderNumber,
    orderDate: order.orderDate,
    totalAmount: order.totalAmount,
    customerId: order.customer.id,
  });
});

// Contadores de auto-incremento
let nextOrderId = Math.max(...orders.map((o) => o.id)) + 1;
let nextItemId = Math.max(...orderItems.map((i) => i.id)) + 1;
let nextCustomerId = Math.max(...customers.map((c) => c.id)) + 1;

module.exports = {
  orders,
  orderItems,
  customers,
  products,
  suppliers,
  getNextOrderId: () => nextOrderId++,
  getNextItemId: () => nextItemId++,
  getNextCustomerId: () => nextCustomerId++,
};
