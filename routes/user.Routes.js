const express = require('express');
const router = express.Router();
const userController = require('../controllers/User.Controller');

router.get('/users', userController.getAllUsers);
router.put('/users/:id', userController.updateUser);
router.delete('/users/:id', userController.deleteUser);
router.get('/users/:id', userController.getUserById);


module.exports = router;