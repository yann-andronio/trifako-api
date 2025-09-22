const express = require('express');
const router = express.Router();
const dechetsController = require('../controllers/dechet.Controller');

router.get('/dechets', dechetsController.getDechets);
router.post('/dechets/increment', dechetsController.updateDechetsincrement);

module.exports = router;
