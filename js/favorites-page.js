// js/favorites-page.js
import { getFavorites } from './favorites.js';
import { createShowCard, clearContainer, showLoader } from './utils.js';

const favGrid = document.getElementById('favGrid');

async function fetchFavoriteShows() {
  const favoriteIds = getFavorites();
  if (favoriteIds.length === 0) {
    favGrid.innerHTML = '<p>No tienes favoritos guardados.</p>';
    return;
  }

  showLoader(favGrid);

  try {
    const requests = favoriteIds.map(id =>
      axios.get(`https://api.tvmaze.com/shows/${id}`)
    );
    const responses = await Promise.all(requests);
    const shows = responses.map(res => res.data);

    clearContainer(favGrid);
    shows.forEach(show => {
      const card = createShowCard(show, 'favorites');
      favGrid.appendChild(card);
    });
  } catch (error) {
    favGrid.innerHTML = '<p>Error al cargar favoritos.</p>';
    console.error(error);
  }
}

document.addEventListener('DOMContentLoaded', fetchFavoriteShows);
