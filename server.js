
const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;
const ADMIN_PASSWORD = 'Venelles2025';

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/commande', (req, res) => {
  const commande = { ...req.body, date: new Date().toLocaleString() };
  const filePath = path.join(__dirname, 'commandes.json');
  let commandes = [];
  if (fs.existsSync(filePath)) {
    commandes = JSON.parse(fs.readFileSync(filePath));
  }
  commandes.push(commande);
  fs.writeFileSync(filePath, JSON.stringify(commandes, null, 2));
  res.status(200).json({ message: 'Commande enregistrée' });
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;
  if (password === ADMIN_PASSWORD) {
    res.json({ success: true });
  } else {
    res.status(401).json({ success: false });
  }
});

app.get('/api/commandes', (req, res) => {
  const filePath = path.join(__dirname, 'commandes.json');
  if (fs.existsSync(filePath)) {
    const commandes = JSON.parse(fs.readFileSync(filePath));
    res.json(commandes);
  } else {
    res.json([]);
  }
});

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
