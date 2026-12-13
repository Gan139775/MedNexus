# MedNexus AI – Connected Intelligence for Better Healthcare

> **Five Medical AI Tools. One Connected Intelligence Platform.**

An academic **AI Explore Exhibition** platform developed at **PES Institute of Technology and Management**, **Department of Computer Science and Design** for **Artificial Intelligence (BCS515B)**.

---

## Featured Medical AI Tools

1. **OneGram AI** ([onegram.ai](https://onegram.ai/)) — Medicine Information & Safety Assistant
2. **medThinks** ([medthinks.com](https://medthinks.com/)) — Clinical Decision Support Platform
3. **X-Ray AI Analyzer** ([x-rayanalyzer.com](https://x-rayanalyzer.com/)) — AI-Based Medical Image Analysis
4. **Healvio** ([healvio.app](https://www.healvio.app/)) — Medical Report & Laboratory Analysis
5. **MediMatch AI** ([medimatchai.in](https://medimatchai.in/)) — Medicine & Health Assistant

> **Medical Safety Notice:** All interactive demonstrations are strictly educational simulations using reference or fictional datasets. They do not provide medical diagnosis, prescribing, or treatment services.

---

## Project Structure

```text
mednexus-ai/
├── frontend/                  # React + Vite + Tailwind CSS + Lucide React
│   ├── src/
│   │   ├── components/        # Reusable UI + 5 independent demo modules + Exhibition Mode
│   │   ├── pages/             # 8 pages including individual tool detail views
│   │   ├── layouts/           # Responsive SaaS dashboard layout (sidebar + top bar)
│   │   ├── data/              # Tool catalog + editable exhibitionConfig.js
│   │   ├── services/          # FastAPI client with automatic offline demo fallback
│   │   └── utils/             # Lucide icon registry + offline educational engine
├── backend/                   # Python FastAPI REST API + SQLite
│   ├── app/
│   │   ├── main.py            # FastAPI entrypoint, CORS, DB seeding
│   │   ├── routes/            # /api/tools and /api/* demo endpoints
│   │   ├── services/          # Separate modular service per medical AI tool
│   │   ├── models/            # SQLAlchemy SQLite models
│   │   ├── schemas/           # Pydantic validation schemas
│   │   └── utils/             # Environment config loader
├── .env.example
├── .gitignore
└── README.md
```

---

## Local Development Setup

### 1. Environment Configuration

Copy `.env.example` to `.env` if you want custom ports, database URLs, or public QR URLs:

```bash
cp .env.example .env
```

### 2. Frontend Setup (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.
Note: All five interactive demonstrations remain 100% usable even when the backend is not running via the built-in offline educational engine.

### 3. Backend Setup (Python FastAPI)

```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS / Linux:
# source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

FastAPI Swagger docs will be available at `http://localhost:8000/docs`.

---

## API Endpoints

- `GET /api/health` — Backend readiness check
- `GET /api/tools` — List all five medical AI tools
- `GET /api/tools/{tool_id}` — Retrieve detailed metadata for a single tool
- `POST /api/medicine-information` — OneGram AI educational demo
- `POST /api/clinical-support` — medThinks transparent calculation & decision-support demo
- `POST /api/medical-image-analysis` — X-Ray AI Analyzer file metadata & simulation demo
- `POST /api/report-analysis` — Healvio PDF text extraction / sample report demo
- `POST /api/health-assistant` — MediMatch AI unified assistant demo

---

---

## Deployment Guide

### Frontend (Vercel)
1. Import the repository in Vercel and set **Root Directory** to `frontend`.
2. Build Command: `npm run build` | Output Directory: `dist`.
3. Add environment variables:
   - `VITE_API_BASE_URL` = your deployed backend URL (e.g. `https://mednexus-api.onrender.com`)
   - `VITE_PUBLIC_URL` = your deployed Vercel URL (used by Exhibition Mode QR Code)

### Backend (Render)
1. Create a Web Service in Render with **Root Directory** set to `backend`.
2. Build Command: `pip install -r requirements.txt`
3. Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Set `ALLOWED_ORIGINS` to your Vercel frontend domain.
