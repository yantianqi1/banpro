const FAVORITES_KEY = 'prompt-favorites';

export function getFavorites(): number[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const stored = localStorage.getItem(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function setFavorites(favorites: number[]): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.error('Failed to save favorites:', error);
  }
}

export function toggleFavorite(id: number, currentFavorites: number[]): number[] {
  return currentFavorites.includes(id)
    ? currentFavorites.filter(f => f !== id)
    : [...currentFavorites, id];
}
