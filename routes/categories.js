var express = require('express');
var router = express.Router();
var categoryController = require('../controllers/categoryController');

router.get('/', categoryController.list);
router.get('/add', categoryController.showAddForm);
router.post('/add', categoryController.add);
router.get('/edit/:id', categoryController.showEditForm);
router.post('/edit/:id', categoryController.edit);

module.exports = router;
