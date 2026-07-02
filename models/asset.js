'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Asset extends Model {
    static associate(models) {
      Asset.belongsTo(models.AssetCategory, { foreignKey: 'categoryId', as: 'category' });
      Asset.hasMany(models.AssetHistory, { foreignKey: 'assetId', as: 'history' });
    }
  }
  Asset.init({
    uniqueId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    serialNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    make: {
      type: DataTypes.STRING,
      allowNull: false
    },
    model: {
      type: DataTypes.STRING,
      allowNull: false
    },
    purchasePrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    purchaseDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('In Stock', 'Issued', 'Scrapped'),
      defaultValue: 'In Stock'
    },
    branch: {
      type: DataTypes.STRING,
      allowNull: false
    },
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'AssetCategories',
        key: 'id'
      }
    }
  }, {
    sequelize,
    modelName: 'Asset',
  });
  return Asset;
};
