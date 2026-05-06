const { Router } = require('express');
const ctrl = require('../controllers/productController');

const router = Router();

router.get('/', ctrl.listProducts);
router.get('/:productId', ctrl.getProduct);

module.exports = router;
