// server.js
import express from 'express';
import cors from 'cors';
import fs from 'fs/promises'; // Use Promise-based version

const app = express();
const PORT = 5000;
const FILE_PATH = './todos.json';

app.use(cors());
app.use(express.json());

// Load todos
app.get('/todos', async (req, res) => {
  try {
    const data = await fs.readFile(FILE_PATH, 'utf-8');
    res.json(JSON.parse(data));
  } catch (err) {
    // File might not exist yet
    res.json([]);
  }
});

// Save todos
app.post('/todos', async (req, res) => {
  try {
    const todos = req.body;
    await fs.writeFile(FILE_PATH, JSON.stringify(todos, null, 2));
    res.json({ message: 'Todos saved!' });
  } catch (err) {
    console.error('Failed to write file', err);
    res.status(500).json({ error: 'Failed to save todos' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
