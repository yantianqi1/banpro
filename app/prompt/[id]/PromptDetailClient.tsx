'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useFavorites } from '@/hooks/useFavorites';
import { useState } from 'react';
import type { Prompt } from '@/types/prompt';
import { LLMChat } from '@/components/LLMChat';

interface PromptDetailClientProps {
  prompt: Prompt | undefined;
}

export function PromptDetailClient({ prompt }: PromptDetailClientProps) {
  const [favorites, toggleFavorite] = useFavorites();
  const [copied, setCopied] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!prompt) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">😕</div>
        <h1 className="text-2xl font-bold mb-4">提示词不存在</h1>
        <Link href="/" className="text-purple-600 hover:underline">
          返回首页
        </Link>
      </div>
    );
  }

  const isFavorite = favorites.includes(prompt.case_number);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleJumpToMain = () => {
    const mainSiteUrl = process.env.NEXT_PUBLIC_MAIN_SITE_URL || 'https://boimage.qtq.cc.cd';
    const encodedPrompt = encodeURIComponent(prompt.prompt);
    window.open(`${mainSiteUrl}/text-image/create?prompt=${encodedPrompt}`, '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-6">
        <Link href="/" className="text-purple-600 hover:underline flex items-center gap-2">
          <span>←</span>
          <span>返回首页</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div>
          <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
            {prompt.local_images[currentImageIndex] && (
              <Image
                src={`/images/${prompt.local_images[currentImageIndex].filename}`}
                alt={prompt.title}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            )}
          </div>

          {/* Thumbnail Grid */}
          {prompt.local_images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {prompt.local_images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`relative aspect-square bg-gray-100 rounded overflow-hidden border-2 transition-colors ${
                    index === currentImageIndex
                      ? 'border-purple-600'
                      : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <Image
                    src={`/images/${img.filename}`}
                    alt={`${prompt.title} - 图片 ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Prompt Details */}
        <div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-start justify-between mb-2">
                <span className="inline-block px-3 py-1 text-sm font-semibold text-purple-600 bg-purple-100 rounded-full">
                  案例 {prompt.case_number}
                </span>
                <button
                  onClick={() => toggleFavorite(prompt.case_number)}
                  className="text-3xl hover:scale-110 transition-transform"
                  aria-label={isFavorite ? '取消收藏' : '收藏'}
                >
                  {isFavorite ? '❤️' : '🤍'}
                </button>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {prompt.title}
              </h1>
              <p className="text-gray-600">
                贡献者: <span className="font-medium">@{prompt.contributor}</span>
              </p>
            </div>

            {/* Prompt Text */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-semibold text-gray-900">提示词</h2>
                <button
                  onClick={handleCopyPrompt}
                  className="px-4 py-2 text-sm font-medium text-purple-600 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
                >
                  {copied ? '✓ 已复制' : '📋 复制提示词'}
                </button>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 whitespace-pre-wrap font-mono max-h-96 overflow-y-auto">
                {prompt.prompt}
              </div>
            </div>

            {/* Description */}
            {prompt.description && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">使用说明</h2>
                <div className="bg-blue-50 rounded-lg p-4 text-sm text-gray-700 whitespace-pre-wrap">
                  {prompt.description}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleJumpToMain}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-lg hover:opacity-90 transition-opacity"
              >
                🚀 跳转到主站生成
              </button>
              <Link
                href="/favorites"
                className="flex-1 px-6 py-3 border-2 border-purple-600 text-purple-600 font-medium rounded-lg hover:bg-purple-50 transition-colors text-center"
              >
                查看我的收藏
              </Link>
            </div>
          </div>

          {/* LLM Chat */}
          <LLMChat currentPrompt={prompt.prompt} />

          {/* Tips */}
          <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 使用提示</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• 点击"复制提示词"可以直接复制完整提示词</li>
              <li>• 点击"跳转到主站生成"可以一键跳转到主站的图片生成页面</li>
              <li>• 提示词中的 [方括号] 内容可以替换为你自己的内容</li>
              <li>• 点击收藏按钮可以保存你喜欢的提示词</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
