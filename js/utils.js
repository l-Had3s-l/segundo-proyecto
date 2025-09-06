// js/utils.js
import { saveFavorite, removeFavorite, getFavorites } from './favorites.js';

export function createShowCard(show, context = 'main') {
  const card = document.createElement('div');
  card.className = 'show-card';

  const isFavorited = getFavorites().includes(show.id);

  card.innerHTML = `
    <a href="detail.html?id=${show.id}" class="show-card__link">
      <img src="${show.image?.medium || 'assets/images/placeholder.jpg'}" alt="${show.name}">
      <h3>${show.name}</h3>
    </a>
    <p>${show.summary || 'Sin descripción disponible'}</p>
    <button class="btn-fav" data-id="${show.id}">
      ${context === 'favorites' ? '❌ Quitar' : isFavorited ? '✅ Guardado' : '⭐ Favorito'}
    </button>
  `;

  const favButton = card.querySelector('.btn-fav');

  if (context === 'favorites') {
    favButton.addEventListener('click', () => {
      removeFavorite(show.id);
      card.remove();
      showToast('Eliminado de favoritos');
    });
  } else {
    favButton.disabled = isFavorited;
    favButton.addEventListener('click', () => {
      saveFavorite(show.id);
      favButton.textContent = '✅ Guardado';
      favButton.disabled = true;
      showToast('Agregado a favoritos');
    });
  }

  return card;
}

export function clearContainer(container) {
  container.innerHTML = '';
}

export function showLoader(container) {
  container.innerHTML = `<div class="loader"></div>`;
}

export function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}
