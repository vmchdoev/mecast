
const API_URL = 'http://localhost:3000/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Erro ao comunicar com o servidor.');
  }

  return data;
}

export const seriesAPI = {
  listar: () => request('/series'),

  buscar: (id) => request(`/series/${id}`),

  criar: (dados) => request('/series', {
    method: 'POST',
    body: JSON.stringify(dados)
  }),

  atualizar: (id, dados) => request(`/series/${id}`, {
    method: 'PUT',
    body: JSON.stringify(dados)
  }),

  excluir: (id) => request(`/series/${id}`, {
    method: 'DELETE'
  })
};

export const episodesAPI = {
  listar: (seriesId) => request(
    `/episodes${seriesId ? `?seriesId=${encodeURIComponent(seriesId)}` : ''}`
  ),

  criar: (dados) => request('/episodes', {
    method: 'POST',
    body: JSON.stringify(dados)
  }),

  atualizar: (id, dados) => request(`/episodes/${id}`, {
    method: 'PUT',
    body: JSON.stringify(dados)
  }),

  excluir: (id) => request(`/episodes/${id}`, {
    method: 'DELETE'
  })
};
