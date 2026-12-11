require('dotenv').config();
const { sequelize } = require('../models');

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: process.env.DB_SYNC_ALTER === 'true' });
    console.log('Database tables created/verified successfully.');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
})();
