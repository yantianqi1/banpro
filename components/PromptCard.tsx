'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Prompt } from '@/types/prompt';

interface PromptCardProps {
  prompt: Prompt;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export function PromptCard({ prompt, isFavorite, onToggleFavorite }: PromptCardProps) {
  const previewImage = prompt.local_images[0];

  return (
    <div className="prompt-card bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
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
                onToggleFavorite(prompt.case_number);
              }}
              className="text-2xl hover:scale-110 transition-transform"
              aria-label={isFavorite ? '取消收藏' : '收藏'}
            >
              {isFavorite ? '❤️' : '🤍'}
            </button>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
            {prompt.title}
          </h3>
          <p className="text-sm text-gray-600 mb-2">
            @{prompt.contributor}
          </p>
          {prompt.description && (
            <p className="text-xs text-gray-500 line-clamp-2">
              {prompt.description.substring(0, 80)}...
            </p>
          )}
        </div>
      </Link>
    </div>
  );
}
