var express = require('express');
var router = express.Router();
var employeeController = require('../controllers/employeeController');

router.get('/', employeeController.list);
router.get('/add', employeeController.showAddForm);
router.post('/add', employeeController.add);
router.get('/edit/:id', employeeController.showEditForm);
router.post('/edit/:id', employeeController.edit);

module.exports = router;
