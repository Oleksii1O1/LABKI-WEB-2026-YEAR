const express = require('express');
const cors = require('cors');
let productsData = require('./productsData');

const app = express();
const DEFAULT_PORT = parseInt(process.env.PORT, 10) || 5000;

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

const SIMULATED_DELAY_MS = 350;


app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'ArsenalUA REST API is running',
    timestamp: new Date().toISOString()
  });
});


app.get('/api/products', (req, res) => {
  const { category, country, stock, search, sortBy } = req.query;

  let results = [...productsData];

  if (category && category !== 'all') {
    results = results.filter(
      (item) => item.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (country && country !== 'all') {
    results = results.filter(
      (item) => item.country.toLowerCase() === country.toLowerCase()
    );
  }

  if (stock && stock !== 'all') {
    if (stock === 'in_stock' || stock === 'true') {
      results = results.filter((item) => item.inStock === true);
    } else if (stock === 'out_of_stock' || stock === 'false') {
      results = results.filter((item) => item.inStock === false);
    }
  }

  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    results = results.filter((item) => {
      return (
        item.name.toLowerCase().includes(q) ||
        item.caliber.toLowerCase().includes(q) ||
        item.country.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }

  if (sortBy) {
    if (sortBy === 'price_asc') {
      results.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      results.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name_asc') {
      results.sort((a, b) => a.name.localeCompare(b.name, 'uk'));
    }
  }

  setTimeout(() => {
    res.json(results);
  }, SIMULATED_DELAY_MS);
});

app.get('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const product = productsData.find((p) => String(p.id) === String(id));

  setTimeout(() => {
    if (!product) {
      return res.status(404).json({
        error: 'Product not found',
        id: id
      });
    }
    res.json(product);
  }, SIMULATED_DELAY_MS);
});


app.post('/api/products', (req, res) => {
  const newProduct = {
    id: Date.now(),
    ...req.body
  };
  productsData.push(newProduct);
  res.status(201).json(newProduct);
});


app.put('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const index = productsData.findIndex((p) => String(p.id) === String(id));
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  productsData[index] = { id: Number(id), ...req.body };
  res.json(productsData[index]);
});


app.patch('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const product = productsData.find((p) => String(p.id) === String(id));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  Object.assign(product, req.body);
  res.json(product);
});


app.delete('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const index = productsData.findIndex((p) => String(p.id) === String(id));
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  const deleted = productsData.splice(index, 1);
  res.json({
    success: true,
    message: `Product #${id} successfully deleted`,
    deleted: deleted[0]
  });
});


app.get('/api/categories', (req, res) => {
  const categories = Array.from(new Set(productsData.map((p) => p.category)));
  res.json(categories);
});


app.get('/api/countries', (req, res) => {
  const countries = Array.from(new Set(productsData.map((p) => p.country)));
  res.json(countries);
});

function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`=========================================`);
    console.log(` ArsenalUA REST API Server is running!`);
    console.log(` Port: ${port}`);
    console.log(` Endpoint: http://localhost:${port}/api/products`);
    console.log(` Health:   http://localhost:${port}/api/health`);
    console.log(`=========================================`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`[УВАГА] Порт ${port} зайнятий. Спроба запустити на порту ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('[ПОМИЛКА СЕРВЕРА]:', err.message);
    }
  });

  return server;
}

const serverInstance = startServer(DEFAULT_PORT);

module.exports = { app, server: serverInstance };
