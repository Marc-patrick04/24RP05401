const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('Option', {
  OptionCode: { type: DataTypes.STRING(20), primaryKey: true },
  OptionName: { type: DataTypes.STRING(120), allowNull: false },
  DepartmentCode: { type: DataTypes.STRING(20), allowNull: false }
}, { tableName: 'Options', timestamps: true });
