const bcrypt = require('bcrypt');
const { User, Option, Department } = require('../models');

exports.list = async (req, res, next) => {
  try {
    const users = await User.findAll({ include: [{ model: Option, as: 'option' }, { model: Department, as: 'department' }], order: [['Role', 'ASC'], ['FirstName', 'ASC']] });
    res.render('admin/users', { title: 'Users', users });
  } catch (error) { next(error); }
};

exports.newPage = async (req, res, next) => {
  try {
    const [options, departments] = await Promise.all([Option.findAll(), Department.findAll()]);
    res.render('admin/user-new', { title: 'Create User', options, departments, user: null });
  } catch (error) { next(error); }
};

exports.create = async (req, res, next) => {
  try {
    const { StudentRegNumber, FirstName, LastName, Email, PhoneNumber, Role, Password, OptionCode, DepartmentCode, Gender } = req.body;
    if (!StudentRegNumber || !FirstName || !LastName || !Email || !Password || !Role) {
      req.flash('error', 'Complete all required fields.');
      return res.redirect('/admin/users/new');
    }
    if (Password.length < 8) {
      req.flash('error', 'Password must contain at least 8 characters.');
      return res.redirect('/admin/users/new');
    }
    if ((Role === 'coordinator' || Role === 'student') && !DepartmentCode) {
      req.flash('error', 'A department is required for coordinators and students.');
      return res.redirect('/admin/users/new');
    }
    await User.create({
      StudentRegNumber, FirstName, LastName, Email, PhoneNumber: PhoneNumber || null,
      Role, Gender: Gender || null, DepartmentCode: DepartmentCode || null, OptionCode: OptionCode || null,
      PasswordHash: await bcrypt.hash(Password, 12)
    });
    req.flash('success', 'User created successfully.');
    res.redirect('/admin/users');
  } catch (error) {
    req.flash('error', error.name === 'SequelizeUniqueConstraintError' ? 'Registration number, email or phone number already exists.' : error.message);
    res.redirect('/admin/users/new');
  }
};

exports.editPage = async (req, res, next) => {
  try {
    const [user, options, departments] = await Promise.all([User.findByPk(req.params.id), Option.findAll(), Department.findAll()]);
    if (!user) return res.status(404).render('errors/404', { title: 'User not found' });
    res.render('admin/user-new', { title: 'Edit User', user, options, departments });
  } catch (error) { next(error); }
};

exports.update = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).render('errors/404', { title: 'User not found' });
    const { FirstName, LastName, Email, PhoneNumber, Role, OptionCode, DepartmentCode, Gender, IsActive, Password } = req.body;
    if (![FirstName, LastName, Email, Role].every(value => value && value.trim())) { req.flash('error', 'Complete all required fields.'); return res.redirect(`/admin/users/${user.StudentRegNumber}/edit`); }
    if ((Role === 'coordinator' || Role === 'student') && !DepartmentCode) { req.flash('error', 'A department is required for coordinators and students.'); return res.redirect(`/admin/users/${user.StudentRegNumber}/edit`); }
    Object.assign(user, { FirstName: FirstName.trim(), LastName: LastName.trim(), Email: Email.trim(), PhoneNumber: PhoneNumber || null, Role, Gender: Gender || null, DepartmentCode: DepartmentCode || null, OptionCode: OptionCode || null, IsActive: IsActive === 'on' });
    if (Password) { if (Password.length < 8) { req.flash('error', 'Password must contain at least 8 characters.'); return res.redirect(`/admin/users/${user.StudentRegNumber}/edit`); } user.PasswordHash = await bcrypt.hash(Password, 12); }
    await user.save();
    req.flash('success', 'User updated successfully.'); res.redirect('/admin/users');
  } catch (error) { req.flash('error', error.name === 'SequelizeUniqueConstraintError' ? 'Email or phone number already exists.' : error.message); res.redirect(`/admin/users/${req.params.id}/edit`); }
};
