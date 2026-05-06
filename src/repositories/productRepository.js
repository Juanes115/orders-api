const db = require('../data/database');

function findAll({ page = 1, limit = 10, supplierId, search, discontinued } = {}) {
  let result = [...db.products];

  if (supplierId) result = result.filter((p) => p.supplierId === Number(supplierId));
  if (search) {
    const q = search.toLowerCase();
    result = result.filter((p) => p.productName.toLowerCase().includes(q));
  }
  if (discontinued !== undefined) {
    const disc = discontinued === 'true' || discontinued === true;
    result = result.filter((p) => p.isDiscontinued === disc);
  }

  const total = result.length;
  const pageNum = Number(page);
  const limitNum = Number(limit);
  const offset = (pageNum - 1) * limitNum;

  const data = result.slice(offset, offset + limitNum).map((p) => {
    const supplier = db.suppliers.find((s) => s.id === p.supplierId);
    return { ...p, supplier };
  });

  return { data, meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) } };
}

function findById(id) {
  const product = db.products.find((p) => p.id === Number(id));
  if (!product) return null;
  const supplier = db.suppliers.find((s) => s.id === product.supplierId);
  return { ...product, supplier };
}

module.exports = { findAll, findById };
