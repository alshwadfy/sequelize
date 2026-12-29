import "dotenv/config";
import { Sequelize } from "sequelize";

const dbName = process.env.DB_NAME || "assignment5";
const dbUser = process.env.DB_USER || "root";
const dbPassword = process.env.DB_PASSWORD ?? "";
const dbHost = process.env.DB_HOST || "localhost";
const dbPort = Number(process.env.DB_PORT) || 3306;

export const sequelize = new Sequelize(dbName, dbUser, dbPassword, {
  host: dbHost,
  port: dbPort,
  dialect: "mysql",
  logging: false,
});

export async function checkDBConnection() {
  await sequelize.authenticate();
  console.log("Database connected successfully.");
}

export async function syncDBConnection() {
  await sequelize.sync({ alter: false });
  console.log("Database tables synced successfully.");
}
