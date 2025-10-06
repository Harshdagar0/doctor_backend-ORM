import { Sequelize } from "sequelize";
import env from 'dotenv'


env.config();


// const db = new Sequelize(process.env.DB_NAME, process.env.DB_USER,process.env.DB_PASSWORD, {
//   host: process.env.DB_HOST,
//   dialect: "mysql",
//   logging: false
// });

const db = new Sequelize(process.env.DATABASE_URL, {
  dialect: "mysql",
  logging: false
});

export default db;
