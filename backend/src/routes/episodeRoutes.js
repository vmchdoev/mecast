const express = require('express');
const router = express.Router();

const {
  listEpisodes,
  getEpisode,
  createEpisode,
  updateEpisode,
  deleteEpisode
} = require('../controllers/episodeController');

router.get('/', listEpisodes);
router.get('/:id', getEpisode);
router.post('/', createEpisode);
router.put('/:id', updateEpisode);
router.delete('/:id', deleteEpisode);

module.exports = router;