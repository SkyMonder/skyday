# SkyDay — Fullstack Calendar (MVP)

Это минимальный **fullstack** проект SkyDay:  
- **Frontend**: React + Vite + Tailwind + FullCalendar  
- **Backend**: Node.js + Express + PostgreSQL (pg)  
- **Deployment**: `render.yaml` настроен для развёртывания на Render (3 сервиса: frontend, backend, postgres).

> Это MVP — функционал: просмотр месяца/недели/дня, добавление/редактирование/удаление событий, напоминания через браузер (Notification API), категории.

## Быстрый старт (локально)
1. Установи Node.js (v18+) и PostgreSQL (или используй Docker).
2. Backend:
   ```bash
   cd backend
   npm install
   # Создай .env с переменной DATABASE_URL, например:
   # DATABASE_URL=postgresql://user:pass@localhost:5432/skyday
   npm run migrate
   npm start
   ```
3. Frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   По умолчанию фронтенд будет обращаться на `http://localhost:3000` в продакшене — в dev Vite проксирует `/api` на backend (конфиг в vite).

## Развёртывание на Render
- В корне есть `render.yaml` — он описывает:
  - Постгрес базу.
  - Web Service для backend (Node).
  - Static Site для frontend (build command + publish dir `dist`).

Перед деплоем в Render:
- Укажи секрет `DATABASE_URL` для backend сервиса в Render (Render автоматически свяжет базу если используешь render.yaml).
- Для Static Site укажи build command `npm run build` (в package.json предусмотрено).

## Структура
- `/frontend` — React приложение.
- `/backend` — Express API.
- `/render.yaml` — конфигурация Render.

Если нужно — могу помочь с настройкой Render по шагам или написать Dockerfile вместо render.yaml.
