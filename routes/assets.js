var express = require('express');
var router = express.Router();
var assetController = require('../controllers/assetController');

router.get('/', assetController.list);
router.get('/add', assetController.showAddForm);
router.post('/add', assetController.add);
router.get('/edit/:id', assetController.showEditForm);
router.post('/edit/:id', assetController.edit);
router.get('/issue/:id', assetController.showIssueForm);
router.post('/issue/:id', assetController.issue);
router.get('/return/:id', assetController.showReturnForm);
router.post('/return/:id', assetController.returnAsset);
router.get('/scrap/:id', assetController.showScrapForm);
router.post('/scrap/:id', assetController.scrap);
router.get('/history/:id', assetController.history);

module.exports = router;
