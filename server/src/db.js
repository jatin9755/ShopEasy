import "dotenv/config";
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});
pool
  .getConnection()
  .then((connection) => {
    console.log("✅ MySQL Database Connected Successfully");
    connection.release();
  })
  .catch((error) => {
    console.log("❌ MySQL Connection Failed:");
    console.log(error.code);
    console.log(error.message);
  });
export default pool;
