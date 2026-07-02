const db = require('../models');
const Asset = db.Asset;
const AssetCategory = db.AssetCategory;
const sequelize = db.sequelize;

exports.index = async (req, res, next) => {
  try {
    const inStockAssets = await Asset.findAll({
      where: { status: 'In Stock' },
      include: [{ model: AssetCategory, as: 'category' }]
    });

    const summaryByBranch = await Asset.findAll({
      where: { status: 'In Stock' },
      attributes: [
        'branch',
        [sequelize.fn('COUNT', sequelize.col('id')), 'totalCount'],
        [sequelize.fn('SUM', sequelize.col('purchasePrice')), 'totalValue']
      ],
      group: ['branch']
    });

    res.render('index', { 
      title: 'Dashboard - Stock View', 
      assets: inStockAssets,
      summary: summaryByBranch
    });
  } catch (err) {
    next(err);
  }
};
