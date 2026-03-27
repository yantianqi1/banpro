'use client';

import { useState } from 'react';
import { SearchBar } from '@/components/SearchBar';
import { PromptGrid } from '@/components/PromptGrid';
import { useFavorites } from '@/hooks/useFavorites';
import { prompts } from '@/data/prompts';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, toggleFavorite] = useFavorites();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-purple-50 via-white to-blue-50 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              探索100个精选AI图像生成提示词
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              浏览大香蕉提示词案例库，获取灵感，一键跳转到主站生成图片
            </p>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-8 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{prompts.length}</div>
              <div className="text-sm text-gray-600">提示词案例</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{favorites.length}</div>
              <div className="text-sm text-gray-600">已收藏</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">192</div>
              <div className="text-sm text-gray-600">示例图片</div>
            </div>
          </div>

          {/* Search Bar */}
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>
      </div>

      {/* Prompt Grid */}
      <div className="container mx-auto px-4 py-8">
        <PromptGrid
          searchQuery={searchQuery}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      </div>
    </div>
  );
}
