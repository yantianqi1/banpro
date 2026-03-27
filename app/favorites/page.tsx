'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useFavorites } from '@/hooks/useFavorites';
import { prompts } from '@/data/prompts';

export default function FavoritesPage() {
  const [favorites, toggleFavorite] = useFavorites();
  const favoritePrompts = prompts.filter(p => favorites.includes(p.case_number));

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          我的收藏
        </h1>
        <p className="text-gray-600">
          你收藏了 <span className="font-semibold text-purple-600">{favoritePrompts.length}</span> 个提示词
        </p>
      </div>

      {favoritePrompts.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">❤️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">还没有收藏任何提示词</h2>
          <p className="text-gray-600 mb-6">浏览提示词库，点击收藏按钮保存你喜欢的提示词</p>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors"
          >
            浏览提示词库
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoritePrompts.map((prompt) => {
            const previewImage = prompt.local_images[0];
            return (
              <div
                key={prompt.case_number}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <Link href={`/prompt/${prompt.case_number}`} className="block">
                  <div className="relative aspect-[4/3] bg-gray-100">
                    {previewImage && (
                      <Image
                        src={`/images/${previewImage.filename}`}
                        alt={prompt.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <span className="inline-block px-2 py-1 text-xs font-semibold text-purple-600 bg-purple-100 rounded">
                        案例 {prompt.case_number}
                      </span>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleFavorite(prompt.case_number);
                        }}
                        className="text-2xl hover:scale-110 transition-transform"
                        aria-label="取消收藏"
                      >
                        ❤️
                      </button>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
                      {prompt.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      @{prompt.contributor}
                    </p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
