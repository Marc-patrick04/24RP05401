const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('Feedback', {
  FeedbackID: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  ProjectCode: { type: DataTypes.STRING(30), allowNull: false },
  AuthorRegNumber: { type: DataTypes.STRING(30), allowNull: false },
  FeedbackText: { type: DataTypes.TEXT, allowNull: false },
  CreatedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { tableName: 'Feedback', timestamps: false });
