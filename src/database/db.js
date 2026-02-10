import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseAsync('livros.db');

export async function createTable() {
  const database = await db;
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS livros (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      autor TEXT NOT NULL,
      ano TEXT NOT NULL
    );
  `);
}

export async function insertLivro(titulo, autor, ano) {
  const database = await db;
  await database.runAsync(
    'INSERT INTO livros (titulo, autor, ano) VALUES (?, ?, ?);',
    [titulo, autor, ano]
  );
}

export async function getLivros() {
  const database = await db;
  const result = await database.getAllAsync(
    'SELECT * FROM livros;'
  );
  return result;
}

export async function deleteLivro(id) {
  const database = await db;
  await database.runAsync(
    'DELETE FROM livros WHERE id = ?;',
    [id]
  );
}
export async function updateLivro(id, titulo, autor, ano) {
  const database = await db;
  await database.runAsync(
    'UPDATE livros SET titulo = ?, autor = ?, ano = ? WHERE id = ?;',
    [titulo, autor, ano, id]
  );
}
