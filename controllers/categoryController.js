const db = require('../models');
const AssetCategory = db.AssetCategory;

exports.list = async (req, res, next) => {
  try {
    const categories = await AssetCategory.findAll();
    res.render('categories/index', { title: 'Asset Categories', categories });
  } catch (err) {
    next(err);
  }
};

exports.showAddForm = (req, res) => {
  res.render('categories/form', { title: 'Add Category', category: {} });
};

exports.add = async (req, res, next) => {
  try {
    await AssetCategory.create(req.body);
    res.redirect('/categories');
  } catch (err) {
    next(err);
  }
};

exports.showEditForm = async (req, res, next) => {
  try {
    const category = await AssetCategory.findByPk(req.params.id);
    if (!category) return res.status(404).send('Not Found');
    res.render('categories/form', { title: 'Edit Category', category });
  } catch (err) {
    next(err);
  }
};

exports.edit = async (req, res, next) => {
  try {
    const category = await AssetCategory.findByPk(req.params.id);
    if (!category) return res.status(404).send('Not Found');
    
    await category.update(req.body);
    res.redirect('/categories');
  } catch (err) {
    next(err);
  }
};
