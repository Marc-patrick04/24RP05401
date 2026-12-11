const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('SupervisorAssignment', {
  AssignmentID: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  ProjectCode: { type: DataTypes.STRING(30), allowNull: false },
  SupervisorRegNumber: { type: DataTypes.STRING(30), allowNull: false },
  AssignedBy: { type: DataTypes.STRING(30), allowNull: false },
  AssignedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { tableName: 'SupervisorAssignments', timestamps: false });
