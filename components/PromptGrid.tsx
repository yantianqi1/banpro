'use client';

import { usePrompts } from '@/hooks/usePrompts';
import { PromptCard } from './PromptCard';

interface PromptGridProps {
  searchQuery: string;
  favorites: number[];
  onToggleFavorite: (id: number) => void;
}

export function PromptGrid({ searchQuery, favorites, onToggleFavorite }: PromptGridProps) {
  const filteredPrompts = usePrompts(searchQuery);

  if (filteredPrompts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-500">
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-xl">没有找到匹配的提示词</p>
        <p className="text-sm mt-2">试试其他关键词吧</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredPrompts.map((prompt) => (
        <PromptCard
          key={prompt.case_number}
          prompt={prompt}
          isFavorite={favorites.includes(prompt.case_number)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
