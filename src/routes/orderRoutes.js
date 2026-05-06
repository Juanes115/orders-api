const { Router } = require('express');
const ctrl = require('../controllers/orderController');

const router = Router();

// Orders CRUD
router.get('/', ctrl.listOrders);
router.post('/', ctrl.createOrder);
router.get('/:orderId', ctrl.getOrder);
router.put('/:orderId', ctrl.replaceOrder);
router.patch('/:orderId', ctrl.patchOrder);
router.delete('/:orderId', ctrl.deleteOrder);

// Order Items
router.get('/:orderId/items', ctrl.listItems);
router.post('/:orderId/items', ctrl.addItem);
router.patch('/:orderId/items/:itemId', ctrl.patchItem);
router.delete('/:orderId/items/:itemId', ctrl.deleteItem);

module.exports = router;
