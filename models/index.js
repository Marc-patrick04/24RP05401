const sequelize = require('../config/database');
const User = require('./User');
const Department = require('./Department');
const Option = require('./Option');
const Project = require('./Project');
const SimilarityCheck = require('./SimilarityCheck');
const SupervisorAssignment = require('./SupervisorAssignment');
const ProgressUpdate = require('./ProgressUpdate');
const Feedback = require('./Feedback');
const Message = require('./Message');

Department.hasMany(Option, { foreignKey: 'DepartmentCode', as: 'options' });
Option.belongsTo(Department, { foreignKey: 'DepartmentCode', as: 'department' });
Department.hasMany(User, { foreignKey: 'DepartmentCode', as: 'users' });
User.belongsTo(Department, { foreignKey: 'DepartmentCode', as: 'department' });

Option.hasMany(User, { foreignKey: 'OptionCode', as: 'students' });
User.belongsTo(Option, { foreignKey: 'OptionCode', as: 'option' });

Option.hasMany(Project, { foreignKey: 'OptionCode', as: 'projects' });
Project.belongsTo(Option, { foreignKey: 'OptionCode', as: 'option' });

User.hasMany(Project, { foreignKey: 'StudentRegNumber', as: 'projects' });
Project.belongsTo(User, { foreignKey: 'StudentRegNumber', as: 'student' });

User.hasMany(Project, { foreignKey: 'CoordinatorRegNumber', as: 'reviewedProjects' });
Project.belongsTo(User, { foreignKey: 'CoordinatorRegNumber', as: 'coordinator' });

Project.hasMany(SimilarityCheck, { foreignKey: 'NewProjectCode', as: 'similarityChecks' });
SimilarityCheck.belongsTo(Project, { foreignKey: 'NewProjectCode', as: 'newProject' });

Project.hasMany(SimilarityCheck, { foreignKey: 'ExistingProjectCode', as: 'matchedBy' });
SimilarityCheck.belongsTo(Project, { foreignKey: 'ExistingProjectCode', as: 'existingProject' });

Project.hasMany(SupervisorAssignment, { foreignKey: 'ProjectCode', as: 'assignments' });
SupervisorAssignment.belongsTo(Project, { foreignKey: 'ProjectCode', as: 'project' });
User.hasMany(SupervisorAssignment, { foreignKey: 'SupervisorRegNumber', as: 'supervisedAssignments' });
SupervisorAssignment.belongsTo(User, { foreignKey: 'SupervisorRegNumber', as: 'supervisor' });

Project.hasMany(ProgressUpdate, { foreignKey: 'ProjectCode', as: 'progressUpdates' });
ProgressUpdate.belongsTo(Project, { foreignKey: 'ProjectCode', as: 'project' });
User.hasMany(ProgressUpdate, { foreignKey: 'StudentRegNumber', as: 'progressSubmissions' });
ProgressUpdate.belongsTo(User, { foreignKey: 'StudentRegNumber', as: 'student' });

Project.hasMany(Feedback, { foreignKey: 'ProjectCode', as: 'feedback' });
Feedback.belongsTo(Project, { foreignKey: 'ProjectCode', as: 'project' });
User.hasMany(Feedback, { foreignKey: 'AuthorRegNumber', as: 'authoredFeedback' });
Feedback.belongsTo(User, { foreignKey: 'AuthorRegNumber', as: 'author' });

Project.hasMany(Message, { foreignKey: 'ProjectCode', as: 'messages' });
Message.belongsTo(Project, { foreignKey: 'ProjectCode', as: 'project' });
User.hasMany(Message, { foreignKey: 'SenderRegNumber', as: 'sentMessages' });
Message.belongsTo(User, { foreignKey: 'SenderRegNumber', as: 'sender' });
User.hasMany(Message, { foreignKey: 'ReceiverRegNumber', as: 'receivedMessages' });
Message.belongsTo(User, { foreignKey: 'ReceiverRegNumber', as: 'receiver' });

module.exports = {
  sequelize, User, Department, Option, Project, SimilarityCheck,
  SupervisorAssignment, ProgressUpdate, Feedback, Message
};
