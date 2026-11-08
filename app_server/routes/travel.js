var express = require('express');
var router = express.Router();
var controller = require('../controllers/travel');

/* GET travel page */
router.get('/', controller.travel);

/* GET trip details page */
router.get('/:tripCode', controller.travelDetails);

module.exports = router;