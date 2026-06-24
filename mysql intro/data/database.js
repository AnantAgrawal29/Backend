const sql = require("mysql2/promise");
const pool = sql.createPool({
  host: "localhost",
  database: "blog",
  user: "root",
  password: "Anant@1174",
});

module.exports = pool;
