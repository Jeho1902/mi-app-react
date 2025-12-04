const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 4000;

const DB_PATH = path.join(__dirname, 'db.json');

app.use(cors());
app.use(bodyParser.json());

function readDB() {
  const raw = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(raw);
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

/* ========= AUTENTICACIÓN ========= */

app.post('/api/login', (req, res) => {
  const { username, password, remember } = req.body;

  const db = readDB();
  const user = db.users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: 'Credenciales incorrectas' });
  }

  user.remember = !!remember;
  writeDB(db);

  res.json({
    id: user.id,
    username: user.username,
    remember: user.remember
  });
});

app.post('/api/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Usuario y contraseña son obligatorios' });
  }

  const db = readDB();

  const alreadyExists = db.users.some((u) => u.username === username);
  if (alreadyExists) {
    return res.status(409).json({ message: 'El usuario ya existe' });
  }

  const newUser = {
    id: db.users.length ? db.users[db.users.length - 1].id + 1 : 1,
    username,
    password,
    remember: false
  };

  db.users.push(newUser);
  writeDB(db);

  res.status(201).json({
    id: newUser.id,
    username: newUser.username
  });
});

/* ========= CLIENTES ========= */
// GET todos + búsqueda ?q=
app.get('/api/clients', (req, res) => {
  const { q } = req.query;
  const db = readDB();
  let clients = db.clients || [];

  if (q) {
    const term = q.toLowerCase();
    clients = clients.filter((c) =>
      Object.values(c).some(
        (v) =>
          typeof v === 'string' &&
          v.toLowerCase().includes(term)
      )
    );
  }

  res.json(clients);
});

// POST crear
app.post('/api/clients', (req, res) => {
  const {
    name,
    documentType,
    documentNumber,
    country,
    city,
    phone,
    address,
    email
  } = req.body;

  const db = readDB();
  const clients = db.clients || [];

  const newClient = {
    id: clients.length ? clients[clients.length - 1].id + 1 : 1,
    name,
    documentType,
    documentNumber,
    country,
    city,
    phone,
    address,
    email
  };

  clients.push(newClient);
  db.clients = clients;
  writeDB(db);

  res.status(201).json(newClient);
});

// PUT actualizar
app.put('/api/clients/:id', (req, res) => {
  const id = Number(req.params.id);
  const db = readDB();
  const clients = db.clients || [];
  const index = clients.findIndex((c) => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Cliente no encontrado' });
  }

  clients[index] = { ...clients[index], ...req.body };
  db.clients = clients;
  writeDB(db);

  res.json(clients[index]);
});

// DELETE eliminar
app.delete('/api/clients/:id', (req, res) => {
  const id = Number(req.params.id);
  const db = readDB();
  let clients = db.clients || [];
  const exists = clients.some((c) => c.id === id);

  if (!exists) {
    return res.status(404).json({ message: 'Cliente no encontrado' });
  }

  clients = clients.filter((c) => c.id !== id);
  db.clients = clients;
  writeDB(db);

  res.json({ message: 'Cliente eliminado' });
});

/* ========= PRODUCTOS ========= */

app.get('/api/products', (req, res) => {
  const { q } = req.query;
  const db = readDB();
  let products = db.products || [];

  if (q) {
    const term = q.toLowerCase();
    products = products.filter((p) =>
      Object.values(p).some(
        (v) =>
          typeof v === 'string' &&
          v.toLowerCase().includes(term)
      )
    );
  }

  res.json(products);
});

app.post('/api/products', (req, res) => {
  const { code, name, price, iva, retention } = req.body;

  const db = readDB();
  const products = db.products || [];

  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    code,
    name,
    price,
    iva,
    retention
  };

  products.push(newProduct);
  db.products = products;
  writeDB(db);

  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const db = readDB();
  const products = db.products || [];
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Producto no encontrado' });
  }

  products[index] = { ...products[index], ...req.body };
  db.products = products;
  writeDB(db);

  res.json(products[index]);
});

app.delete('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const db = readDB();
  let products = db.products || [];
  const exists = products.some((p) => p.id === id);

  if (!exists) {
    return res.status(404).json({ message: 'Producto no encontrado' });
  }

  products = products.filter((p) => p.id !== id);
  db.products = products;
  writeDB(db);

  res.json({ message: 'Producto eliminado' });
});

/* ========= FACTURAS ========= */

app.get('/api/invoices', (req, res) => {
  const { q } = req.query;
  const db = readDB();
  let invoices = db.invoices || [];

  if (q) {
    const term = q.toLowerCase();
    invoices = invoices.filter((inv) =>
      Object.values(inv).some(
        (v) =>
          typeof v === 'string' &&
          v.toLowerCase().includes(term)
      )
    );
  }

  res.json(invoices);
});

app.post('/api/invoices', (req, res) => {
  const {
    number,
    date,
    emitter,
    client,
    product,
    tax,
    value,
    total
  } = req.body;

  const db = readDB();
  const invoices = db.invoices || [];

  const newInvoice = {
    id: invoices.length ? invoices[invoices.length - 1].id + 1 : 1,
    number,
    date,
    emitter,
    client,
    product,
    tax,
    value,
    total
  };

  invoices.push(newInvoice);
  db.invoices = invoices;
  writeDB(db);

  res.status(201).json(newInvoice);
});

app.put('/api/invoices/:id', (req, res) => {
  const id = Number(req.params.id);
  const db = readDB();
  const invoices = db.invoices || [];
  const index = invoices.findIndex((inv) => inv.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Factura no encontrada' });
  }

  invoices[index] = { ...invoices[index], ...req.body };
  db.invoices = invoices;
  writeDB(db);

  res.json(invoices[index]);
});

app.delete('/api/invoices/:id', (req, res) => {
  const id = Number(req.params.id);
  const db = readDB();
  let invoices = db.invoices || [];
  const exists = invoices.some((inv) => inv.id === id);

  if (!exists) {
    return res.status(404).json({ message: 'Factura no encontrada' });
  }

  invoices = invoices.filter((inv) => inv.id !== id);
  db.invoices = invoices;
  writeDB(db);

  res.json({ message: 'Factura eliminada' });
});

app.listen(PORT, () => {
  console.log(`Backend escuchando en http://localhost:${PORT}`);
});
