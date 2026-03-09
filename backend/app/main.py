from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="SmartRoute AI API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/api/optimize")
def optimize_route(req: dict):
    # Mock optimization response
    return {
        "visit_order": [0, 1, 2],
        "ordered_points": [
            {"name": "Warehouse", "lat": 40.7128, "lon": -74.0060},
            {"name": "Stop 1", "lat": 40.7580, "lon": -73.9855},
            {"name": "Stop 2", "lat": 40.7489, "lon": -73.9680}
        ],
        "distance_matrix": [[0, 300, 600], [300, 0, 400], [600, 400, 0]],
        "distance_matrix_meters": [[0, 1000, 2000], [1000, 0, 1500], [2000, 1500, 0]],
        "route_geometry": [[40.7128, -74.0060], [40.7580, -73.9855], [40.7489, -73.9680]]
    }
