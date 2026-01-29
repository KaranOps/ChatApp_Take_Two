# SaaS Project Management Prototype

A multi-tenant Project Management MVP built with FastAPI, React, and PostgreSQL.

## Features
- **Multi-tenancy**: Organization-based data isolation.
- **Task Management**: Create projects and tasks (Kanban/List style).
- **Real-time**: WebSocket integration for instant updates.
- **Auth**: JWT-based authentication with Organization context.

## Tech Stack
- **Backend**: FastAPI, SQLAlchemy, PostgreSQL
- **Frontend**: React, Vite, Tailwind CSS v4

## Setup Instructions

### 1. Database
Ensure PostgreSQL is running.
Configure `backend/.env` (create from reference if needed):
```env
DATABASE_URL=postgresql://user:pass@localhost:5432/saas_db
```

### 2. Backend
```bash
# From root directory
python -m venv venv
.\venv\Scripts\activate
pip install -r backend/requirements.txt

# Initialize Database
python -m backend.init_db
```

### 3. Frontend
```bash
cd frontend
npm install
```

## Running the App
**Manually:**
1. Backend: `.\venv\Scripts\uvicorn backend.main:app --reload`
2. Frontend: `cd frontend` -> `npm run dev`

**Helper Script (Windows):**
```powershell
.\run_dev.ps1
```
