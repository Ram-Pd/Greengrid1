from fastapi import APIRouter
from typing import List
from schemas import HotspotResult, OptimizedRoute
from services.ml_service import predict_hotspots, optimize_routes

router = APIRouter()

@router.get("/hotspots", response_model=List[HotspotResult])
async def get_hotspots():
    mock_location = {"lat": 40.7128, "lng": -74.0060}
    return predict_hotspots(mock_location)

@router.get("/routes/optimize", response_model=List[OptimizedRoute])
async def get_optimized_routes():
    # Mock optimizing for 3 trucks
    return optimize_routes([], 3)

@router.get("/stats")
async def get_dashboard_stats():
    return {
        "daily_waste_generation_kg": 4500,
        "recycling_percentage": 34.5,
        "landfill_reduction_percentage": 12.2,
        "active_users": 1250,
        "recent_alerts": [
            {"type": "BIN_FULL", "bin_id": "BIN-4123", "message": "Bin critically full in Sector 4"},
            {"type": "HOTSPOT", "location": "Central Park", "message": "High accumulation predicted this weekend"}
        ]
    }
