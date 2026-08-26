const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');

// Define the routes
router.post('/createuser', userController.createUser);
router.post('/loginuser', userController.loginUser);

//export the router
module.exports = router;