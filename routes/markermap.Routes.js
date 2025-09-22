const express = require('express');
const router = express.Router();
const markermapController = require('../controllers/markermap.Controller');

router.post('/markers', markermapController.addMarker);
router.get('/markers', markermapController.getMarkers);
router.delete('/markers/:id', markermapController.deleteMarker);

module.exports = router;
