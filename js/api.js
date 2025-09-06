// js/api.js
export async function searchShows(query) {
  try {
    const res = await axios.get('https://api.tvmaze.com/search/shows', {
      params: { q: query }
    });
    return res.data;
  } catch (error) {
    console.error('Error en búsqueda:', error.message);
    throw new Error('No se pudo obtener resultados');
  }
}

export async function getShowDetails(id) {
  try {
    const res = await axios.get(`https://api.tvmaze.com/shows/${id}`);
    return res.data;
  } catch (error) {
    console.error('Error en detalle:', error.message);
    throw new Error('No se pudo cargar el detalle');
  }
}