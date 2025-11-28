const sqlite3 = require('sqlite3').verbose();
const path = require('path');

//Caminho do banco de dados
const dbPath = path.join(__dirname, 'database.db');

//criar conexões 
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Erro ao conectar ao banco de dados:', err.message);
    } else {
        console.log('Conectado ao banco de dados');
        initDatabase();
    }
});

// Inicializar Tabelas
function initDatabase() {
    db.run(`
        CREATE TABLE IF NOT EXISTS withdraw_requests (
           id INTEGER PRIMARY KEY AUTOINCREMENT,
           student_id TEXT NOT NULL,
           student_name TEXT NOT NULL,
           requester_name TEXT NOT NULL,
           date TEXT NOT NULL,
           time TEXT NOT NULL
           notes TEXT
           status TEXT DEFAULT 'Pendente'
           created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `, (err) => {
        if (err) {
            console.error('Erro ao criar a tabela:', err.message);
        } else {
            console.log('Tabela withdraw_requests pronta');
        }
    });
} 

module.exports = db;

