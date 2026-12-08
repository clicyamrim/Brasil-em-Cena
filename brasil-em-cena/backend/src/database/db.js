
const Database = require('better-sqlite3');
const fs = require('node:fs');
const path = require('node:path');

const caminhoBanco = path.join(__dirname, 'brasil-em-cena.db');

const db = new Database(caminhoBanco);

db.pragma('foreign_keys = ON');

const caminhoSchema = path.join(__dirname, 'schema.sql');
const schema = fs.readFileSync(caminhoSchema, 'utf8');

db.exec(schema);
const colunasSugestoes = db.prepare('PRAGMA table_info(sugestoes)').all();
if (!colunasSugestoes.some((coluna) => coluna.name === 'eixo')) {
  db.exec('ALTER TABLE sugestoes ADD COLUMN eixo TEXT');
}

module.exports = db;
