const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
//import authentication middleware
const { verifyToken  } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/role');

//define the routes
router.post('/createproduct', verifyToken, productController.createProduct);
router.post('/createproductwithimage', verifyToken, authorizeRoles('admin'), productController.createProductWithImage);
router.put('/updateproduct/:id', verifyToken, authorizeRoles('admin, storekeeper '), productController.updateProduct);
router.get('/getproductbyid/:id', verifyToken, productController.getProductsById);
router.get('/getproducts', verifyToken, productController.getAllProducts);

module.exports = router;