# GreenGrid Smart Waste Management System

GreenGrid is a production-ready, highly scalable smart city platform designed to optimize waste management through AI-powered waste classification, ML hotspot predictions, and route optimization.

## Architecture

1. **Backend** (`/backend`): 
   - **Framework:** FastAPI
   - **AI/ML:** OpenCV mock, Scikit-Learn RandomForest prediction models, Optimization algos for trucks.
   - **Realtime:** WebSockets for live maps and bin monitoring.
   
2. **Frontend** (`/frontend`):
   - **Framework:** React + Vite
   - **UI:** TailwindCSS (Dark Neon Glassmorphism Theme)
   - **Map:** Leaflet (React-Leaflet) for Realtime tracking.
   - **Analytics:** Recharts.

3. **Mobile App** (`/mobile`):
   - **Framework:** Flutter (Dark Neon UI matching dashboard)
   - **Features:** AI Camera waste upload, EcoPoints Leaderboard.

## How to Run

### Docker (Recommended)
You can bring up the entire Municipal Platform (Frontend + Backend + DB) via Docker Compose.

```bash
cd GreenGrid
docker-compose up --build
```

- **Dashboard**: http://localhost:5173 (Port mapped to 80 via nginx)
- **API Swagger Docs**: http://localhost:8000/docs
- **WebSocket Route**: `ws://localhost:8000/ws/updates`

### Run Mobile App
Change into the `mobile/` directory and run via Flutter:
```bash
cd GreenGrid/mobile
flutter run
```

## AI Models (Implemented Pipelines)
The ML modules and route optimization structures are housed in `backend/services/ml_service.py`. The backend APIs accept file uploads (`/waste/upload`) and perform simulated processing to mimic a deployed TensorFlow CNN edge node.
