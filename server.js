const express = require('express');
const { DatabaseSync } = require('node:sqlite');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// Conecta ao banco (cria o arquivo tasks.db se não existir)
const db = new DatabaseSync('tasks.db');

// Cria a tabela de tarefas se ela ainda não existir
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    done INTEGER DEFAULT 0
  )
`);

// 1. LISTAR tarefas
app.get('/tasks', (req, res) => {
  const rows = db.prepare('SELECT * FROM tasks ORDER BY id ASC').all();
  // SQLite guarda true/false como 1/0; convertemos de volta para booleano
  const tasks = rows.map(t => ({ ...t, done: Boolean(t.done) }));
  res.json(tasks);
});

// 2. CRIAR tarefa
app.post('/tasks', (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: "O título da tarefa é obrigatório" });
  }

  const info = db.prepare('INSERT INTO tasks (title) VALUES (?)').run(title);
  const newTask = {
    id: Number(info.lastInsertRowid),
    title,
    done: false
  };

  res.status(201).json(newTask);
});

// 3. MARCAR/DESMARCAR como concluída
app.patch('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const { done } = req.body;

  const existing = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: "Tarefa não encontrada" });
  }

  // Se enviaram boolean, usa; senão, inverte o valor atual
  const newDone = typeof done === 'boolean' ? done : !existing.done;

  db.prepare('UPDATE tasks SET done = ? WHERE id = ?').run(newDone ? 1 : 0, id);

  const updated = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
  res.json({ ...updated, done: Boolean(updated.done) });
});

// 4. EXCLUIR tarefa
app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const info = db.prepare('DELETE FROM tasks WHERE id = ?').run(id);

  if (info.changes === 0) {
    return res.status(404).json({ error: "Tarefa não encontrada" });
  }

  res.status(204).end();
});

// Liga o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});