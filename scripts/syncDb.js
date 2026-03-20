require('dotenv').config();
const { sequelize } = require('../models');
(async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('Database synchronized successfully');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
})();
