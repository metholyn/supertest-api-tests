const express = require('express');

const app = express();
app.use(express.json());

let items = [
  { id: 1, name: 'Test item 1', status: 'active' },
  { id: 2, name: 'Test item 2', status: 'inactive' }
];
let nextId = 3;

app.get('/api/items', (req, res) => {
  res.status(200).json(items);
});

app.get('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const item = items.find((i) => i.id === id);
  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }
  res.status(200).json(item);
});

app.post('/api/items', (req, res) => {
  const { name, status } = req.body;
  if (!name) {
    return res.status(400).json({ message: 'Name is required' });
  }
  const newItem = { id: nextId++, name, status: status || 'active' };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.put('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const item = items.find((i) => i.id === id);
  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }
  if (req.body.name !== undefined) item.name = req.body.name;
  if (req.body.status !== undefined) item.status = req.body.status;
  res.status(200).json(item);
});

app.delete('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Item not found' });
  }
  items.splice(index, 1);
  res.status(204).send();
});

module.exports = app;
