from pydantic import BaseModel, EmailStr
from typing import Optional, List

# --- Auth Schemas ---
class Token(BaseModel):
    access_token: str
    token_type: str

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    location: Optional[str] = None

class User(BaseModel):
    id: str
    name: str
    email: EmailStr
    ecopoints: int
    location: Optional[str] = None

# --- Waste Classification Response ---
class ClassificationResult(BaseModel):
    waste_type: str
    confidence: float
    instruction: str

# --- Hotspot Response ---
class HotspotResult(BaseModel):
    location: dict # e.g. {"lat": 12.0, "lng": 13.0}
    predicted_overflow_time: str
    bin_id: str
    probability: float

# --- Routes Response ---
class OptimizedRoute(BaseModel):
    truck_id: str
    route_points: List[dict]
    estimated_time: str
    fuel_efficiency_score: float
