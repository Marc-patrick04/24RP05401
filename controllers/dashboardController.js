const { Project, User, SupervisorAssignment, ProgressUpdate } = require('../models');
const { Op } = require('sequelize');

exports.dashboard = async (req, res, next) => {
  try {
    const role = req.user.Role;
    let stats = {};
    let projects = [];

    if (role === 'student') {
      const where = { StudentRegNumber: req.user.StudentRegNumber };
      stats.total = await Project.count({ where });
      stats.pending = await Project.count({ where: { ...where, ProjectStatus: 'Pending' } });
      stats.approved = await Project.count({ where: { ...where, ProjectStatus: { [Op.in]: ['Approved', 'In Progress', 'Completed'] } } });
      projects = await Project.findAll({ where, order: [['createdAt', 'DESC']], limit: 6 });
    } else if (role === 'supervisor') {
      const assignments = await SupervisorAssignment.findAll({ where: { SupervisorRegNumber: req.user.StudentRegNumber }, attributes: ['ProjectCode'] });
      const codes = assignments.map(a => a.ProjectCode);
      stats.assigned = codes.length;
      projects = await Project.findAll({ where: { ProjectCode: { [Op.in]: codes } }, order: [['updatedAt', 'DESC']], limit: 8 });
    } else if (role === 'coordinator') {
      stats.proposals = await Project.count({ where: { ProjectStatus: 'Pending' } });
      stats.approved = await Project.count({ where: { ProjectStatus: { [Op.in]: ['Approved', 'In Progress', 'Completed'] } } });
      stats.students = await User.count({ where: { Role: 'student' } });
      stats.supervisors = await User.count({ where: { Role: 'supervisor' } });
      projects = await Project.findAll({ where: { ProjectStatus: 'Pending' }, order: [['SubmittedAt', 'ASC']], limit: 8, include: [{ model: User, as: 'student' }] });
    } else {
      stats.users = await User.count();
    }

    res.render('dashboard', { title: 'Dashboard', stats, projects });
  } catch (error) { next(error); }
};
