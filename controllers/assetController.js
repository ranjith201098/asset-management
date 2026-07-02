const db = require('../models');
const Asset = db.Asset;
const AssetCategory = db.AssetCategory;
const Employee = db.Employee;
const AssetHistory = db.AssetHistory;

exports.list = async (req, res, next) => {
  try {
    const assets = await Asset.findAll({
      where: {
        status: {
          [db.Sequelize.Op.ne]: 'Scrapped'
        }
      },
      include: [{ model: AssetCategory, as: 'category' }]
    });
    const categories = await AssetCategory.findAll();
    res.render('assets/index', { title: 'Assets', assets, categories });
  } catch (err) {
    next(err);
  }
};

exports.showAddForm = async (req, res, next) => {
  try {
    const categories = await AssetCategory.findAll();
    res.render('assets/form', { title: 'Add Asset', asset: {}, categories });
  } catch (err) {
    next(err);
  }
};

exports.add = async (req,res,next) => {
try {
  const asset = await Asset.create(req.body);
  await AssetHistory.create({
 assetId: asset.id,
    action: 'Purchased',
    notes: 'Initial purchase'
  });
res.redirect('/assets');
} catch (e) {
  next(e);
}
};

exports.showEditForm = async (req, res, next) => {
  try {
    const asset = await Asset.findByPk(req.params.id);
    if (!asset) return res.status(404).send('Not Found');
    const categories = await AssetCategory.findAll();
    res.render('assets/form', { title: 'Edit Asset', asset, categories });
  } catch (err) {
    next(err);
  }
};

exports.edit = async (req, res, next) => {
  try {
    const asset = await Asset.findByPk(req.params.id);
    if (!asset) return res.status(404).send('Not Found');
    await asset.update(req.body);
    res.redirect('/assets');
  } catch (err) {
    next(err);
  }
};

exports.showIssueForm = async (req, res, next) => {
  try {
    const asset = await Asset.findByPk(req.params.id);
    if (!asset || asset.status !== 'In Stock') return res.status(400).send('Asset not available for issue');
    const employees = await Employee.findAll({ where: { isActive: true } });
    res.render('assets/issue', { title: 'Issue Asset', asset, employees });
  } catch (err) {
    next(err);
  }
};

exports.issue = async (req, res, next) => {
  try {
    const asset = await Asset.findByPk(req.params.id);
    if (!asset || asset.status !== 'In Stock') return res.status(400).send('Asset not available for issue');
    
    await asset.update({ status: 'Issued' });
    await AssetHistory.create({
      assetId: asset.id,
      employeeId: req.body.employeeId,
      action: 'Issued',
      notes: req.body.notes
    });
    res.redirect('/assets');
  } catch (err) {
    next(err);
  }
};

exports.showReturnForm = async (req, res, next) => {
  try {
    const asset = await Asset.findByPk(req.params.id, {
      include: [{
        model: AssetHistory,
        as: 'history',
        order: [['createdAt', 'DESC']],
        limit: 1,
        include: [{ model: Employee }]
      }]
    });
    if (!asset || asset.status !== 'Issued') return res.status(400).send('Asset not issued');
    res.render('assets/return', { title: 'Return Asset', asset });
  } catch (err) {
    next(err);
  }
};

exports.returnAsset = async (req, res, next) => {
  try {
    const asset = await Asset.findByPk(req.params.id);
    if (!asset || asset.status !== 'Issued') return res.status(400).send('Asset not issued');
    
    await asset.update({ status: 'In Stock' });
    
    // Find the current employee to log properly
    const lastHistory = await AssetHistory.findOne({
      where: { assetId: asset.id, action: 'Issued' },
      order: [['createdAt', 'DESC']]
    });

    await AssetHistory.create({
      assetId: asset.id,
      employeeId: lastHistory ? lastHistory.employeeId : null,
      action: 'Returned',
      reason: req.body.reason,
      notes: req.body.notes
    });
    res.redirect('/assets');
  } catch (err) {
    next(err);
  }
};

exports.showScrapForm = async (req, res, next) => {
  try {
    const asset = await Asset.findByPk(req.params.id);
    if (!asset || asset.status === 'Scrapped') return res.status(400).send('Asset already scrapped');
    res.render('assets/scrap', { title: 'Scrap Asset', asset });
  } catch (err) {
    next(err);
  }
};

exports.scrap = async (req, res, next) => {
  try {
    const asset = await Asset.findByPk(req.params.id);
    if (!asset) return res.status(404).send('Not Found');
    
    await asset.update({ status: 'Scrapped' });
    await AssetHistory.create({
      assetId: asset.id,
      action: 'Scrapped',
      reason: req.body.reason,
      notes: req.body.notes
    });
    res.redirect('/assets');
  } catch (err) {
    next(err);
  }
};

exports.history = async (req, res, next) => {
  try {
    const asset = await Asset.findByPk(req.params.id, {
      include: [
        { model: AssetCategory, as: 'category' },
        { 
          model: AssetHistory, 
          as: 'history',
          include: [{ model: Employee }]
        }
      ],
      order: [[ { model: AssetHistory, as: 'history' }, 'createdAt', 'DESC' ]]
    });
    if (!asset) return res.status(404).send('Not Found');
    res.render('assets/history', { title: 'Asset History', asset });
  } catch (err) {
    next(err);
  }
};
