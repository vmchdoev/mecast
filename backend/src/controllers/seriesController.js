
const prisma = require('../config/database');

// Listar todas as séries
async function listarSeries(req, res) {
  try {
    const series = await prisma.series.findMany({
      include: { episodes: true },
      orderBy: { createdAt: 'desc' }
    });

    return res.json(series);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: 'Erro ao listar séries.'
    });
  }
}

// Buscar uma série pelo ID
async function buscarSerie(req, res) {
  try {
    const { id } = req.params;

    const serie = await prisma.series.findUnique({
      where: { id },
      include: { episodes: true }
    });

    if (!serie) {
      return res.status(404).json({
        error: 'Série não encontrada.'
      });
    }

    return res.json(serie);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: 'Erro ao buscar série.'
    });
  }
}

// Cadastrar uma série
async function criarSerie(req, res) {
  try {
    const { title, description, author } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        error: 'O título é obrigatório.'
      });
    }

    const serie = await prisma.series.create({
      data: {
        title: title.trim(),
        description,
        author
      }
    });

    return res.status(201).json(serie);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: 'Erro ao criar série.'
    });
  }
}

// Atualizar uma série
async function atualizarSerie(req, res) {
  try {
    const { id } = req.params;
    const { title, description, author } = req.body;

    if (title !== undefined && !title.trim()) {
      return res.status(400).json({
        error: 'O título não pode ficar vazio.'
      });
    }

    const data = {};

    if (title !== undefined) data.title = title.trim();
    if (description !== undefined) data.description = description;
    if (author !== undefined) data.author = author;

    const serie = await prisma.series.update({
      where: { id },
      data
    });

    return res.json(serie);
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        error: 'Série não encontrada.'
      });
    }

    console.error(error);
    return res.status(500).json({
      error: 'Erro ao atualizar série.'
    });
  }
}

// Excluir uma série
async function excluirSerie(req, res) {
  try {
    const { id } = req.params;

    await prisma.series.delete({
      where: { id }
    });

    return res.json({
      message: 'Série excluída com sucesso.'
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        error: 'Série não encontrada.'
      });
    }

    console.error(error);
    return res.status(500).json({
      error: 'Erro ao excluir série.'
    });
  }
}

module.exports = {
  listarSeries,
  buscarSerie,
  criarSerie,
  atualizarSerie,
  excluirSerie
};
