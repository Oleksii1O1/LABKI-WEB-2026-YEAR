const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const DB_FILE = path.join(__dirname, 'beers.json');

// дозволяє відкривати сторінку не з сервера (file://, Live Server)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const readBeers = () => JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
const writeBeers = (beers) => fs.writeFileSync(DB_FILE, JSON.stringify(beers, null, 2));

function validate(b) {
  const { name, description, price, volume, abv } = b || {};
  return typeof name === 'string' && name.trim().length >= 2 &&
    typeof description === 'string' && description.trim().length >= 5 &&
    Number(price) > 0 && Number(volume) >= 100 && Number(volume) <= 3000 &&
    Number(abv) >= 0 && Number(abv) <= 20;
}

function clean(b) {
  return {
    name: b.name.trim(),
    description: b.description.trim(),
    price: Number(b.price),
    volume: Number(b.volume),
    abv: Number(b.abv),
    image: (b.image || '').trim()
  };
}

// READ (all)
app.get('/api/beers', (req, res) => {
  const search = (req.query.search || '').trim().toLowerCase();
  const beers = readBeers();
  const result = search
    ? beers.filter(b => b.name.toLowerCase().includes(search))
    : beers;
  res.json(result);
});

// READ (one)
app.get('/api/beers/:id', (req, res) => {
  const beer = readBeers().find(b => b.id === Number(req.params.id));
  if (!beer) return res.status(404).json({ error: 'Beer not found' });
  res.json(beer);
});

// CREATE
app.post('/api/beers', (req, res) => {
  if (!validate(req.body)) return res.status(400).json({ error: 'Invalid data' });
  const beers = readBeers();
  const id = beers.reduce((max, b) => Math.max(max, b.id), 0) + 1;
  const beer = { id, ...clean(req.body) };
  beers.push(beer);
  writeBeers(beers);
  res.status(201).json(beer);
});

// UPDATE
app.put('/api/beers/:id', (req, res) => {
  if (!validate(req.body)) return res.status(400).json({ error: 'Invalid data' });
  const beers = readBeers();
  const i = beers.findIndex(b => b.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ error: 'Beer not found' });
  beers[i] = { id: beers[i].id, ...clean(req.body) };
  writeBeers(beers);
  res.json(beers[i]);
});

// DELETE
app.delete('/api/beers/:id', (req, res) => {
  const beers = readBeers();
  const i = beers.findIndex(b => b.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ error: 'Beer not found' });
  beers.splice(i, 1);
  writeBeers(beers);
  res.status(204).end();
});

const PORT = process.env.PORT || 2007;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
