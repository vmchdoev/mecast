
const express = require('express');
const router = express.Router();

const {
  listarSeries,
  buscarSerie,
  criarSerie,
  atualizarSerie,
  excluirSerie
} = require('../controllers/seriesController');

router.get('/', listarSeries);
router.get('/:id', buscarSerie);
router.post('/', criarSerie);
router.put('/:id', atualizarSerie);
router.delete('/:id', excluirSerie);

module.exports = router;
