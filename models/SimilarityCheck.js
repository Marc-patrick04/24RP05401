const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('SimilarityCheck', {
  SimilarityCheckID: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  NewProjectCode: { type: DataTypes.STRING(30), allowNull: false },
  ExistingProjectCode: { type: DataTypes.STRING(30), allowNull: false },
  NameSimilarity: { type: DataTypes.FLOAT, allowNull: false },
  ProblemSimilarity: { type: DataTypes.FLOAT, allowNull: false },
  SolutionSimilarity: { type: DataTypes.FLOAT, allowNull: false },
  AbstractSimilarity: { type: DataTypes.FLOAT, allowNull: false },
  OverallSimilarity: { type: DataTypes.FLOAT, allowNull: false },
  CheckedBy: { type: DataTypes.STRING(30), allowNull: false },
  CheckedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
}, { tableName: 'SimilarityChecks', timestamps: false });
