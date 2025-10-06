import { Sequelize } from "sequelize";

const db = new Sequelize("doctor", "root", "", {
  host: "localhost",
  dialect: "mysql",
  logging: false
});

export default db;
