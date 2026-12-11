const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('Project', {
  ProjectCode: { type: DataTypes.STRING(30), primaryKey: true },
  ProjectName: { type: DataTypes.STRING(220), allowNull: false },
  ProjectProblems: { type: DataTypes.TEXT('long'), allowNull: false },
  ProjectSolutions: { type: DataTypes.TEXT('long'), allowNull: false },
  ProjectAbstract: { type: DataTypes.TEXT('long'), allowNull: false },
  ProjectDissertation: { type: DataTypes.STRING(255), allowNull: true },
  ProjectSourceCodes: { type: DataTypes.STRING(255), allowNull: true },
  StudentRegNumber: { type: DataTypes.STRING(30), allowNull: false },
  OptionCode: { type: DataTypes.STRING(20), allowNull: true },
  ProjectStatus: {
    type: DataTypes.ENUM('Pending', 'Changes Requested', 'Approved', 'Rejected', 'In Progress', 'Completed'),
    allowNull: false, defaultValue: 'Pending'
  },
  IsPublished: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  CoordinatorRegNumber: { type: DataTypes.STRING(30), allowNull: true },
  CoordinatorComment: { type: DataTypes.TEXT, allowNull: true },
  SubmittedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  ApprovedAt: { type: DataTypes.DATE, allowNull: true },
  CompletedAt: { type: DataTypes.DATE, allowNull: true }
}, { tableName: 'Projects', timestamps: true });
