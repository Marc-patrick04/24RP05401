require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, User, Department, Option } = require('../models');

(async () => {
  try {
    await sequelize.authenticate();
    const department = await Department.findByPk('ICT');
    if (!department) await Department.create({ DepartmentCode: 'ICT', DepartmentName: 'Information and Communication Technology' });
    const option = await Option.findByPk('IT');
    if (!option) await Option.create({ OptionCode: 'IT', OptionName: 'Information Technology', DepartmentCode: 'ICT' });

    const reg = process.env.SEED_ADMIN_REG || 'ADMIN001';
    const existing = await User.findByPk(reg);
    if (!existing) {
      await User.create({
        StudentRegNumber: reg,
        FirstName: process.env.SEED_ADMIN_NAME || 'System Administrator',
        LastName: 'Admin',
        Email: process.env.SEED_ADMIN_EMAIL || 'admin@rpmusanze.ac.rw',
        PasswordHash: await bcrypt.hash(process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123!', 12),
        Role: 'admin',
        IsActive: true
      });
      console.log(`Created admin account: ${reg}`);
    } else {
      console.log(`Admin account ${reg} already exists.`);
    }
    console.log('Seed completed. Change the default password after login.');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
})();
