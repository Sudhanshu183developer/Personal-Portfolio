# Portfolio (React + Express)

This repository contains a minimal full-stack portfolio template: a React (Vite) frontend and an Express backend API.

Folders:
- `backend` — Express API (port 4000)
- `frontend` — Vite + React app (port 3000)

Quick start (Windows PowerShell):

1) Install backend dependencies and start server:

```powershell
cd .\backend ; npm install
# then in dev: npm run dev (requires nodemon) or run: npm start
npm start
```

2) Install frontend dependencies and start dev server:

```powershell
cd ..\frontend ; npm install
npm run dev
```

The frontend Vite server proxies `/api` to the backend at `http://localhost:4000` (see `vite.config.js`).

Notes / next steps:
- Replace sample projects in `backend/data/projects.json` with your projects.
- Hook `/api/contact` to an email service / database in production.
- I can add TypeScript, Tailwind, authentication, or deploy scripts if you want — tell me which features to add next.
