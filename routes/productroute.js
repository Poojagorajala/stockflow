const express = require('express');
const router = express.Router();
const products = require('../controllers/productcontroller');
const upload = require('../middleware/multerconfig');

router.get('/create', products.createproductForm);
router.post('/create',upload.single('file'),products.createproduct);

router.get('/all', products.getAllproducts);

router.get('/update/:id', products.editproductform);
router.post('/update/:id',upload.single('file'),products.updateProduct);

router.post('/delete/:id', products.deleteProduct);

module.exports = router;