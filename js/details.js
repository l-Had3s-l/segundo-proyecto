import { getShowDetails } from './api.js';
import { showLoader } from './utils.js';

const detailContainer = document.querySelector('#details');

// Obtener el ID desde la URL
function getShowIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

// Renderizar detalle de la serie
function renderShowDetail(show) {
  detailContainer.innerHTML = `
    <div class="show-details">
    <img class="show-details__image" src="${show.image?.original}" alt="${show.name}">
    <div class="info">
      <h2>${show.name}</h2>
      <p>${show.summary}</p>
        <p>${show.summary || 'Sin descripción disponible'}</p>
        <p><strong>Géneros:</strong> ${show.genres.join(', ') || 'N/A'}</p>
        <p><strong>Idioma:</strong> ${show.language}</p>
        <p><strong>Rating:</strong> ${show.rating?.average || 'No disponible'}</p>
        <p><strong>Estado:</strong> ${show.status}</p>
      </div>
    </div>
  `;
}

//Inicializar vista de detalle
async function initDetailPage() {
  const showId = getShowIdFromURL();
  if (!showId) {
    detailContainer.innerHTML = `<p class="error">ID no válido</p>`;
    return;
  }

  showLoader(detailContainer);

  try {
    const show = await getShowDetails(showId);
    renderShowDetail(show);
  } catch (error) {
    detailContainer.innerHTML = `<p class="error">No se pudo cargar el detalle</p>`;
  }
}

document.addEventListener('DOMContentLoaded', initDetailPage);
