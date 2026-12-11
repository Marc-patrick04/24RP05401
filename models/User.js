const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('User', {
  StudentRegNumber: { type: DataTypes.STRING(30), primaryKey: true },
  FirstName: { type: DataTypes.STRING(80), allowNull: false },
  LastName: { type: DataTypes.STRING(80), allowNull: false },
  Gender: { type: DataTypes.ENUM('Male', 'Female', 'Other'), allowNull: true },
  Email: { type: DataTypes.STRING(150), allowNull: false, unique: true, validate: { isEmail: true } },
  PhoneNumber: { type: DataTypes.STRING(30), unique: true, allowNull: true },
  PasswordHash: { type: DataTypes.STRING(255), allowNull: false },
  Role: { type: DataTypes.ENUM('student', 'coordinator', 'supervisor', 'admin'), allowNull: false, defaultValue: 'student' },
  DepartmentCode: { type: DataTypes.STRING(20), allowNull: true },
  OptionCode: { type: DataTypes.STRING(20), allowNull: true },
  IsActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
}, { tableName: 'Users', timestamps: true });
