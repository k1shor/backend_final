const { Sequelize } = require('sequelize');
require('dotenv').config();
const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  dialect: process.env.DB_DIALECT || 'mysql',
  logging: false,
  define: { freezeTableName: true, timestamps: true },
});
async function connectDb() {
  try {
    await sequelize.authenticate();
    console.log('DATABASE CONNECTED SUCCESSFULLY');
  } catch (error) { console.log(error); throw error; }
}
module.exports = { sequelize, connectDb };
