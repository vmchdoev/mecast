
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const seriesRoutes = require('./routes/seriesRoutes');
const episodeRoutes = require('./routes/episodeRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'API meCast funcionando!',
    status: 'online'
  });
});

app.use('/api/series', seriesRoutes);
app.use('/api/episodes', episodeRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor meCast rodando em http://localhost:${PORT}`);
});
