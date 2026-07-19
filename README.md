# VORTEX Social Command Center

AI-powered social media management platform with dashboard, publishing studio, AI content generation, calendar, and analytics.

## Features

- **Dashboard** — Real-time analytics, AI viral predictor, performance charts
- **Publish Studio** — Drag-and-drop upload, multi-platform publishing, AI captions/hashtags
- **AI Studio** — Caption generator, hashtag suggestions, video script writer, virality analyzer
- **Content Calendar** — Visual view, drag-and-drop scheduling, best posting times
- **Media Library** — Organize and manage content assets

## Tech Stack

**Frontend:** Next.js 14, TypeScript, Tailwind CSS, Framer Motion, Three.js, Zustand, Recharts
**Backend:** Express.js, Prisma ORM (SQLite), Socket.IO, Stripe
**AI:** Ollama (Llama 3.2) + Google Gemini
**Integrations:** TikTok, Instagram, YouTube, Twitter, Facebook OAuth

## Getting Started

```bash
cd vortex-social
npm install
cd backend && npm install && cp .env.example .env
npx prisma db push
npx tsx src/index.ts              # Backend (port 3001)
# In new terminal:
cd .. && npm run dev               # Frontend (port 3000)
```

## Architecture

Monorepo with Next.js App Router frontend and Express API backend. Cyberpunk/neon dark theme. Deployable via Docker and Vercel.
