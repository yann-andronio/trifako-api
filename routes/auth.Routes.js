const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.Controller');

// Route d'inscription
router.post('/registeradmin', authController.registeradmin);
router.post('/loginadmin', authController.loginadmin);
router.post('/loginUser', authController.loginUser);
router.post('/registerUser', authController.registerUser);

module.exports = router;
