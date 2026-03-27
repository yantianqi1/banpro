'use client';

import { useState, useEffect } from 'react';
import { getFavorites, setFavorites, toggleFavorite as toggleFav } from '@/lib/storage';

export function useFavorites() {
  const [favorites, setFavoritesState] = useState<number[]>([]);

  useEffect(() => {
    setFavoritesState(getFavorites());
  }, []);

  const toggleFavorite = (id: number) => {
    const newFavorites = toggleFav(id, favorites);
    setFavoritesState(newFavorites);
    setFavorites(newFavorites);
  };

  return [favorites, toggleFavorite] as const;
}
