import { searchShows } from './api.js';
import { createShowCard, clearContainer, showLoader } from './utils.js';

const searchForm = document.querySelector('#searchForm');
const searchInput = document.querySelector('#searchInput');
const resultsContainer = document.querySelector('#resultsGrid');

searchForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const query = searchInput.value.trim();
  if (query.length < 3) {
    resultsContainer.innerHTML = `<p class="feedback">Escribe al menos 3 caracteres</p>`;
    return;
  }

  showLoader(resultsContainer);

  try {
    const results = await searchShows(query);
    clearContainer(resultsContainer);

    if (results.length === 0) {
      resultsContainer.innerHTML = `<p class="feedback">No se encontraron resultados</p>`;
      return;
    }

    results.forEach(({ show }) => {
      const card = createShowCard(show);
      resultsContainer.appendChild(card);
    });
  } catch (error) {
    resultsContainer.innerHTML = `<p class="error">Error al cargar resultados</p>`;
  }
});