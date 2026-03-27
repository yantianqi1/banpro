import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "大香蕉提示词库 - 100个AI图像生成提示词案例",
  description: "浏览100个大香蕉提示词案例，包含完整提示词、示例图片和标签。支持搜索、收藏和一键跳转到主站生成。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <footer className="bg-gray-800 text-white py-6">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm opacity-80">
              数据来源：<a href="https://nanobanana-hub.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">nanobanana-hub.com</a> | 图片遵循 CC BY 4.0 协议
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
