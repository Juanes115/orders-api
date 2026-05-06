const db = require('../data/database');

function findAll({ page = 1, limit = 10, country, city, search } = {}) {
  let result = [...db.customers];
  if (country) result = result.filter((c) => c.country.toLowerCase() === country.toLowerCase());
  if (city) result = result.filter((c) => c.city.toLowerCase().includes(city.toLowerCase()));
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (c) =>
        c.firstName.toLowerCase().includes(q) ||
        c.lastName.toLowerCase().includes(q)
    );
  }
  const total = result.length;
  const pageNum = Number(page);
  const limitNum = Number(limit);
  const offset = (pageNum - 1) * limitNum;
  return {
    data: result.slice(offset, offset + limitNum),
    meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
  };
}

function findById(id) {
  return db.customers.find((c) => c.id === Number(id)) || null;
}

module.exports = { findAll, findById };
