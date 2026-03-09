<div align="center">

```
███████╗███╗   ███╗ █████╗ ██████╗ ████████╗██████╗  ██████╗ ██╗   ██╗████████╗███████╗
██╔════╝████╗ ████║██╔══██╗██╔══██╗╚══██╔══╝██╔══██╗██╔═══██╗██║   ██║╚══██╔══╝██╔════╝
███████╗██╔████╔██║███████║██████╔╝   ██║   ██████╔╝██║   ██║██║   ██║   ██║   █████╗  
╚════██║██║╚██╔╝██║██╔══██║██╔══██╗   ██║   ██╔══██╗██║   ██║██║   ██║   ██║   ██╔══╝  
███████║██║ ╚═╝ ██║██║  ██║██║  ██║   ██║   ██║  ██║╚██████╔╝╚██████╔╝   ██║   ███████╗
╚══════╝╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝  ╚═════╝    ╚═╝   ╚══════╝
```

### 🚚 AI-Powered Intelligent Logistics Route Optimizer

<br/>

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![OpenStreetMap](https://img.shields.io/badge/OpenStreetMap-7EBC6F?style=for-the-badge&logo=openstreetmap&logoColor=white)](https://www.openstreetmap.org/)

<br/>

> *"The shortest distance between two points is a straight line — but the smartest route is calculated by AI."*

<br/>

---

</div>

## 🗺️ What is SmartRoute AI?

**SmartRoute AI** is a full-stack intelligent logistics route optimization engine that eliminates delivery inefficiency at scale. Drop in a warehouse, add your stops, pick your vehicle — and watch AI crunch the optimal path in real time, rendered live on an interactive map.

Built on Google OR-Tools' Travelling Salesman Problem (TSP) solver, backed by a blazing-fast FastAPI service, and visualized through a sleek React + Leaflet interface — SmartRoute AI turns complex logistics into a single click.

<br/>

---

## ✨ Features at a Glance

| Feature | Description |
|---|---|
| 📍 **Smart Location Search** | Powered by Nominatim (OpenStreetMap) — no API key needed |
| 🧠 **AI Route Optimization** | Google OR-Tools TSP solver finds the shortest multi-stop route |
| 🗺️ **Live Map Visualization** | Route polyline rendered in real-time via Leaflet + OpenStreetMap |
| 🚗 **Vehicle-Aware Routing** | Choose between Bike, Van, or Truck for context-aware optimization |
| ⚡ **Instant Results** | FastAPI backend delivers optimized routes with minimal latency |
| 🌐 **Open-Source Stack** | Zero proprietary lock-in — fully open-source routing (OSRM) |

<br/>

---

## 🏗️ Tech Stack

```
┌─────────────────────────────────────────────────────┐
│                   SMARTROUTE AI                      │
│                                                     │
│  ┌──────────────┐        ┌──────────────────────┐  │
│  │   FRONTEND   │◄──────►│      BACKEND         │  │
│  │              │        │                      │  │
│  │  React       │        │  Python 3.10+        │  │
│  │  TailwindCSS │        │  FastAPI             │  │
│  │  Leaflet.js  │        │  Google OR-Tools     │  │
│  │  OpenStrMap  │        │  OSRM Routing        │  │
│  └──────────────┘        └──────────────────────┘  │
│         │                          │                │
│         └──────── REST API ────────┘                │
└─────────────────────────────────────────────────────┘
```

<br/>

---

## 📁 Project Structure

```
smartroute-ai/
├── 📂 frontend/          # React + Vite + TailwindCSS app
│   ├── src/
│   │   ├── App.jsx       # Main application component
│   │   └── ...
│   └── package.json
│
├── 📂 backend/           # FastAPI Python service
│   ├── app/
│   │   └── main.py       # API routes + OR-Tools optimizer
│   └── requirements.txt
│
└── 📄 README.md
```

<br/>

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `18+`
- **Python** `3.10+`

---

### ⚙️ Backend Setup

```bash
# Create & activate virtual environment
python -m venv .venv

# Windows (PowerShell)
.\.venv\Scripts\Activate.ps1

# macOS/Linux
source .venv/bin/activate

# Install dependencies
pip install -r backend/requirements.txt

# Launch the API server
uvicorn backend.app.main:app --reload --port 8000
```

> 🟢 Backend running at **http://localhost:8000**  
> 📖 API Docs available at **http://localhost:8000/docs**

---

### 🎨 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

> 🟢 Frontend running at **http://localhost:5173** (or as shown by Vite)

<br/>

---

## 🧭 How to Use

```
Step 1 ──► 🏭  Select your Warehouse location using the search box
Step 2 ──► 📍  Add multiple delivery stops
Step 3 ──► 🚚  Choose your Vehicle Type  (Bike / Van / Truck)
Step 4 ──► ⚡  Click  [ Optimize Route ]
Step 5 ──► 🗺️  View the optimized stop order & route polyline on the live map
```

<br/>

---

## ☁️ Deployment Guide

### 🔵 Frontend → Netlify

```bash
# Build the production bundle
cd frontend
npm run build

# Deploy via Netlify CLI
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

> After deploying, update `frontend/src/App.jsx`:  
> Replace `http://localhost:8000` with your live backend URL.

---

### 🟣 Backend → Railway

```bash
# Install Railway CLI & deploy
npm install -g @railway/cli
railway login
railway link
railway deploy
```

**Alternative platforms:**

| Platform | Command |
|---|---|
| **Render** | Set build command: `pip install -r requirements.txt && uvicorn backend.app.main:app --host 0.0.0.0 --port $PORT` |
| **Heroku** | Use `Procfile` or `heroku.yml` |

---

### 🔒 Production Checklist

- [ ] Update API base URL in frontend from `localhost:8000` → deployed backend URL
- [ ] Update CORS in `backend/app/main.py` to allow your frontend domain
- [ ] Consider self-hosting OSRM for production (public server has rate limits)

<br/>

---

## 🧠 How the Optimization Works

SmartRoute AI uses the **Travelling Salesman Problem (TSP)** algorithm via Google OR-Tools to determine the most efficient delivery sequence.

```
Input:  Warehouse + N delivery stops + distances matrix (via OSRM)
        ↓
        OR-Tools TSP Solver (constraint programming)
        ↓
Output: Optimal visiting order that minimizes total travel distance
```

Real road distances are fetched from the **OSRM** (Open Source Routing Machine) public server, ensuring routes respect actual road networks — not just straight-line distances.

<br/>

---

## 🛠️ API Reference

| Endpoint | Method | Description |
|---|---|---|
| `/optimize` | `POST` | Submit warehouse + stops → returns optimized route |
| `/health` | `GET` | Health check |
| `/docs` | `GET` | Interactive Swagger UI |

<br/>

---

## 🤝 Contributing

Contributions are welcome! Here's how:

```bash
# 1. Fork the repository
# 2. Create your feature branch
git checkout -b feature/AmazingFeature

# 3. Commit your changes
git commit -m 'Add some AmazingFeature'

# 4. Push to the branch
git push origin feature/AmazingFeature

# 5. Open a Pull Request
```

<br/>

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

<br/>

---

<div align="center">

**Built with ❤️ by [Prawinkumar](https://github.com/Prawinkumar007)**

*If SmartRoute AI helped you, consider giving it a ⭐ on GitHub!*

```
"Optimize every mile. Deliver every smile."
```

</div>
