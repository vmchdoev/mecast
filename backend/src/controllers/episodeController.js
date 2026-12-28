const prisma = require('../config/database');

const listEpisodes = async (req, res) => {
  try {
    const { seriesId } = req.query;

    const episodes = await prisma.episode.findMany({
      where: seriesId ? { seriesId } : {},
      include: { series: true },
      orderBy: { createdAt: 'desc' }
    });

    res.json(episodes);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao listar episódios.' });
  }
};

const getEpisode = async (req, res) => {
  try {
    const episode = await prisma.episode.findUnique({
      where: { id: req.params.id },
      include: { series: true }
    });

    if (!episode) {
      return res.status(404).json({ error: 'Episódio não encontrado.' });
    }

    res.json(episode);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar episódio.' });
  }
};

const createEpisode = async (req, res) => {
  try {
    const {
      title,
      description,
      audioUrl,
      fileName,
      mimeType,
      size,
      publishedAt,
      duration,
      status,
      seriesId
    } = req.body;

    if (!title || !seriesId) {
      return res.status(400).json({
        error: 'Título e série são obrigatórios.'
      });
    }

    const episode = await prisma.episode.create({
      data: {
        title,
        description,
        audioUrl,
        fileName,
        mimeType,
        size: size != null ? Number(size) : null,
        publishedAt: publishedAt ? new Date(publishedAt) : null,
        duration: duration != null ? Number(duration) : null,
        status: status || 'DRAFT',
        seriesId
      }
    });

    res.status(201).json(episode);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar episódio.' });
  }
};

const updateEpisode = async (req, res) => {
  try {
    const {
      title,
      description,
      audioUrl,
      fileName,
      mimeType,
      size,
      publishedAt,
      duration,
      status,
      seriesId
    } = req.body;

    const episode = await prisma.episode.update({
      where: { id: req.params.id },
      data: {
        title,
        description,
        audioUrl,
        fileName,
        mimeType,
        size: size != null ? Number(size) : undefined,
        publishedAt: publishedAt
          ? new Date(publishedAt)
          : publishedAt === null
            ? null
            : undefined,
        duration: duration != null ? Number(duration) : undefined,
        status,
        seriesId
      }
    });

    res.json(episode);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar episódio.' });
  }
};

const deleteEpisode = async (req, res) => {
  try {
    await prisma.episode.delete({
      where: { id: req.params.id }
    });

    res.json({ message: 'Episódio excluído com sucesso.' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao excluir episódio.' });
  }
};

module.exports = {
  listEpisodes,
  getEpisode,
  createEpisode,
  updateEpisode,
  deleteEpisode
};