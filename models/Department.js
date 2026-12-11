const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('Department', {
  DepartmentCode: { type: DataTypes.STRING(20), primaryKey: true },
  DepartmentName: { type: DataTypes.STRING(120), allowNull: false, unique: true }
}, { tableName: 'Departments', timestamps: true });
