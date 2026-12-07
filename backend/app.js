const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/salud', (req, res) => {
  res.json({ mensaje: 'Backend de PetMatch funcionando' });
});

module.exports = app;