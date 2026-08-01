const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

//define the routes
router.post('/createproduct', productController.createProduct);
router.put('/updateproduct/:id', productController.updateProduct);

module.exports = router;