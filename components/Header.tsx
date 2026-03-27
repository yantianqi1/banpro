'use client';

import Link from 'next/link';

export function Header() {
  return (
    <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 hover:opacity-90 transition-opacity">
            <div className="text-4xl">🍌</div>
            <div>
              <h1 className="text-2xl font-bold">大香蕉提示词库</h1>
              <p className="text-sm opacity-90">100个AI图像生成提示词案例</p>
            </div>
          </Link>
          <nav className="flex items-center space-x-6">
            <Link
              href="/"
              className="hover:underline font-medium"
            >
              首页
            </Link>
            <Link
              href="/favorites"
              className="hover:underline font-medium flex items-center space-x-1"
            >
              <span>❤️</span>
              <span>我的收藏</span>
            </Link>
            <a
              href={process.env.NEXT_PUBLIC_MAIN_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-purple-600 px-4 py-2 rounded-full font-medium hover:bg-opacity-90 transition-colors"
            >
              前往主站
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
