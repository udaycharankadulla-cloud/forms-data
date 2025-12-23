const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "uday1234",
  database: "formsdata"
});

module.exports = db;
