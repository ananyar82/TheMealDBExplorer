# TheMealDB Explorer (Miaoda Project)

A modern web application to explore recipes from TheMealDB. This repo contains:
- Frontend: React + Vite + TypeScript + Tailwind
- Backend: Spring Boot proxy API with in-memory Caffeine cache

Quick links
- Frontend dev: http://127.0.0.1:5173
- Backend API base: http://localhost:4000/api

Prerequisites
- Node.js ≥ 20, pnpm installed
- Java 17+, Maven
- (Optional) Docker if you containerize

Setup (one-time)
1. Install frontend deps:
   pnpm install

2. Backend (from repo root):
   cd backend
   mvn -U clean package

Running (dev)
- Start backend (from backend folder)
  mvn spring-boot:run
  (serves API on port 4000)

- Configure frontend to call backend:
  Create .env in repo root with:
  VITE_API_BASE=http://localhost:4000/api

- Start frontend (repo root)
  pnpm run start
  Open http://127.0.0.1:5173

API Endpoints (proxied by backend)
- GET /api/search?q={name}
- GET /api/categories
- GET /api/category/{name}
- GET /api/meal/{id}
- GET /api/random

Health
- GET /actuator/health (backend)

Notes
- Backend caches responses with Caffeine (TTL & max-size configurable).
- Keep .env out of git; use .env.example for public defaults.
- See IMPLEMENTATION.md for detailed structure and files to review.
