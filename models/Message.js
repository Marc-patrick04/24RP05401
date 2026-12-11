const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('Message', {
  MessageID: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  ProjectCode: { type: DataTypes.STRING(30), allowNull: false },
  SenderRegNumber: { type: DataTypes.STRING(30), allowNull: false },
  ReceiverRegNumber: { type: DataTypes.STRING(30), allowNull: false },
  MessageText: { type: DataTypes.TEXT, allowNull: false },
  SentAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  IsRead: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { tableName: 'Messages', timestamps: false });
