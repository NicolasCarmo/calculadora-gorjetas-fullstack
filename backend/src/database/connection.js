const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const databasePath = path.resolve(__dirname, "../../database.sqlite");

const database = new sqlite3.Database(databasePath, function (error) {
  if (error) {
    console.log("Erro ao conectar ao banco de dados");
    return;
  }

  console.log("Banco de dados conectado");
});

database.serialize(() => {
  database.run(`
    CREATE TABLE IF NOT EXISTS tips (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      bill_amount REAL NOT NULL,
      tip_percentage REAL NOT NULL,
      people_count INTEGER NOT NULL,
      tip_amount REAL NOT NULL,
      total_amount REAL NOT NULL,
      amount_per_person REAL NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

module.exports = database;