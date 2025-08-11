const express = require('express');
const router = express.Router();
const orders = require('../controllers/orderController');

router.get('/create', orders.orderForm);

router.post('/create', orders.createOrder);

router.get('/all', orders.getAllOrders);

router.get('/edit/:id', orders.editOrderForm);

router.post('/update/:id', orders.updateOrder);

router.post('/delete/:id', orders.deleteOrder);

module.exports = router;
