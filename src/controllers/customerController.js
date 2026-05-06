const db = require('../data/database');
const customerRepo = require('../repositories/customerRepository');

function listCustomers(req, res, next) {
  try {
    const result = customerRepo.findAll(req.query);
    res.json(result);
  } catch (err) { next(err); }
}

function getCustomer(req, res, next) {
  try {
    const customer = customerRepo.findById(req.params.customerId);
    if (!customer) return res.status(404).json({ message: 'Cliente no encontrado' });
    res.json(customer);
  } catch (err) { next(err); }
}

module.exports = { listCustomers, getCustomer };
