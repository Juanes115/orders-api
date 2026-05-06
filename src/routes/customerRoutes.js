const { Router } = require('express');
const ctrl = require('../controllers/customerController');

const router = Router();

router.get('/', ctrl.listCustomers);
router.get('/:customerId', ctrl.getCustomer);

module.exports = router;
