const express = require('express');
const router = express.Router();
const orderf= require('../controllers/orderfcontroller');


router.get('/feedback/:id', orderf.feedbackForm);
router.post('/feedback/:id', orderf.submitFeedback);

module.exports=router;