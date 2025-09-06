// js/favorites.js
const STORAGE_KEY = 'tvmaze_favorites';

export function saveFavorite(id) {
  const favorites = getFavorites();
  if (!favorites.includes(id)) {
    favorites.push(id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }
}

export function getFavorites() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function removeFavorite(id) {
  const updated = getFavorites().filter(favId => favId !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}