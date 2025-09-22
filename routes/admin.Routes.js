const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.Controller');

router.get('/admins', adminController.getAlladmins);
router.put('/admins/:id', adminController.updateAdmin);
router.delete('/admins/:id', adminController.deleteAdmmin);

module.exports = router;
