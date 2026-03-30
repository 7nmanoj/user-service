const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "mysql",
  user: "root",
  password: "password",
  database: "users_db"
});

module.exports = pool.promise();