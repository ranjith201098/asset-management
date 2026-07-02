'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class AssetHistory extends Model {
    static associate(models) {
      AssetHistory.belongsTo(models.Asset, { foreignKey: 'assetId' });
      AssetHistory.belongsTo(models.Employee, { foreignKey: 'employeeId' });
    }
  }
  AssetHistory.init({
    assetId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Assets',
        key: 'id'
      }
    },
    employeeId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'Employees',
        key: 'id'
      }
    },
    action: {
      type: DataTypes.ENUM('Purchased', 'Issued', 'Returned', 'Scrapped'),
      allowNull: false
    },
    actionDate: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    reason: {
      type: DataTypes.STRING
    },
    notes: {
      type: DataTypes.TEXT
    }
  }, {
    sequelize,
    modelName: 'AssetHistory',
  });
  return AssetHistory;
};
