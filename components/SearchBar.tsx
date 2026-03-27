'use client';

import { useState } from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative max-w-2xl mx-auto mb-8">
      <div className={`relative transition-all duration-200 ${isFocused ? 'scale-105' : ''}`}>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="搜索提示词、标题或贡献者..."
          className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-full focus:border-purple-500 focus:outline-none shadow-sm"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl">
          🔍
        </div>
      </div>
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-12 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          aria-label="清除搜索"
        >
          ✕
        </button>
      )}
    </div>
  );
}
