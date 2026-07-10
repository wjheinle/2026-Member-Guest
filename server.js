const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'calcutta.json');

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'));
}
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({}));
}

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Get all bids
app.get('/api/bids', (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    res.json(data);
  } catch(e) {
    res.json({});
  }
});

// Save a bid: { buyer, amount }
app.post('/api/bids/:key', (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    const { buyer, amount } = req.body;
    data[req.params.key] = { buyer, amount: parseFloat(amount) || 0 };
    fs.writeFileSync(DATA_FILE, JSON.stringify(data));
    res.json({ ok: true });
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});

// Clear a bid
app.delete('/api/bids/:key', (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    delete data[req.params.key];
    fs.writeFileSync(DATA_FILE, JSON.stringify(data));
    res.json({ ok: true });
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`MG2026 Calcutta app running on port ${PORT}`);
});
