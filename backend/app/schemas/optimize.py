from __future__ import annotations

from enum import Enum
from typing import List, Optional

from pydantic import BaseModel, Field


class VehicleType(str, Enum):
    bike = "bike"
    van = "van"
    truck = "truck"


class Point(BaseModel):
    name: str
    lat: float
    lon: float


class OptimizeRequest(BaseModel):
    warehouse: Optional[Point] = None
    stops: List[Point] = []
    vehicle_type: VehicleType = VehicleType.van


class OptimizeResponse(BaseModel):
    visit_order: List[int]
    ordered_points: List[Point]
    distance_matrix: List[List[int]]
    distance_matrix_meters: List[List[int]]
    route_geometry: List[List[float]]
