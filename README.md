# 🍌 大香蕉提示词库

一个精美的提示词聚合网站，展示100个AI图像生成提示词案例。

![Next.js](https://img.shields.io/badge/Next.js-16.2.1-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)

## ✨ 功能特性

- 📚 **100个精选提示词** - 来自大香蕉社区的精选案例
- 🎨 **瀑布流展示** - Pinterest风格的图片网格布局
- 🔍 **实时搜索** - 搜索标题、提示词、贡献者
- ❤️ **收藏功能** - 保存你喜欢的提示词（localStorage持久化）
- 🖼️ **图片画廊** - 多图展示，支持切换
- 📋 **一键复制** - 快速复制完整提示词
- 🚀 **跳转生成** - 一键跳转到主站图片生成页面
- 📱 **响应式设计** - 完美适配移动端和桌面端
- ⚡ **静态导出** - SEO友好，快速加载

## 🚀 快速开始

### 环境要求

- Node.js 18+
- npm 或 pnpm

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000

### 构建静态网站

```bash
npm run build
```

构建产物在 `out/` 目录

### 预览构建结果

```bash
npx serve out
```

## 📁 项目结构

```
banana-prompts-hub/
├── app/                   # Next.js App Router页面
├── components/            # React组件
├── hooks/                 # React Hooks
├── data/                  # 数据文件
│   ├── cases_data.json   # 100个提示词案例
│   └── tags.json         # 标签数据
├── public/images/         # 示例图片
├── lib/                   # 工具函数
└── types/                 # TypeScript类型
```

## 🎯 使用指南

### 浏览提示词

1. 访问首页，浏览100个提示词案例
2. 使用搜索框查找特定主题
3. 点击卡片查看详情

### 收藏提示词

1. 点击卡片上的❤️按钮收藏
2. 访问"我的收藏"页面查看已收藏项
3. 收藏数据保存在浏览器本地存储

### 跳转到主站

1. 点击"跳转到主站生成"按钮
2. 自动跳转到主站的图片生成页面
3. 提示词已预填充，可直接使用

## 🔧 配置

### 环境变量

创建 `.env.local` 文件：

```env
MAIN_SITE_URL=http://localhost:3000  # 主站地址
```

### 数据更新

```bash
# 复制新的JSON数据
cp /path/to/cases_data.json data/

# 复制图片
cp -r /path/to/images public/images/
```

## 📦 部署

### Vercel

```bash
vercel --prod
```

### Netlify

```bash
npm run build
# 部署 out/ 目录
```

### GitHub Pages

```bash
npm run build
# 推送 out/ 目录到 gh-pages 分支
```

## 📊 数据来源

- **提示词案例**: 100个大香蕉提示词案例
- **图片**: 192张示例图片
- **标签**: 来自主站标签系统

## 📄 许可证

- **代码**: MIT License
- **图片**: CC BY 4.0
- **提示词**: 社区贡献

## 🙏 致谢

- 提示词来源：[大香蕉提示词案例库](https://nanobanana-hub.com/)
- 贡献者：@Jimmy_JingLv 及社区贡献者

## 📝 更新日志

### v1.0.0 (2026-03-27)

- ✅ 初始版本发布
- ✅ 100个提示词案例
- ✅ 瀑布流展示
- ✅ 搜索和收藏功能
- ✅ 静态导出支持

---

Made with ❤️ by image-ji team
