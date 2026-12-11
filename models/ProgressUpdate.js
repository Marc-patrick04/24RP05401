const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('ProgressUpdate', {
  ProgressID: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  ProjectCode: { type: DataTypes.STRING(30), allowNull: false },
  StudentRegNumber: { type: DataTypes.STRING(30), allowNull: false },
  Title: { type: DataTypes.STRING(180), allowNull: false },
  Description: { type: DataTypes.TEXT, allowNull: false },
  AttachmentPath: { type: DataTypes.STRING(255), allowNull: true },
  SubmittedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { tableName: 'ProgressUpdates', timestamps: false });
