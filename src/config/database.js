const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Cria ou conecta ao arquivo do banco de dados
const dbPath = path.resolve(__dirname, '../../produtos.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Erro ao conectar ao SQLite:', err.message);
    } else {
        console.log('Conectado ao banco de dados SQLite.');
    }
});

// Cria a tabela de produtos caso ela não exista
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS produtos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            preco REAL NOT NULL,
            quantidade INTEGER NOT NULL
        )
    `);
});

module.exports = db;