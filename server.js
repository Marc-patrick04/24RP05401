require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Database connection established.');
    app.listen(PORT, () => console.log(`RP/FYP PORTAL running at http://localhost:${PORT}`));
  } catch (error) {
    console.error('Unable to start application:', error.message);
    process.exit(1);
  }
}

start();
