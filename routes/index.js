var express = require('express');
var router = express.Router();
var dashboardController = require('../controllers/dashboardController');

var employeesRouter = require('./employees');
var categoriesRouter = require('./categories');
var assetsRouter = require('./assets');

router.get('/', dashboardController.index);

router.use('/employees', employeesRouter);
router.use('/categories', categoriesRouter);
router.use('/assets', assetsRouter);

module.exports = router;
