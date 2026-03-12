from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import auth, waste, dashboard, realtime

app = FastAPI(
    title="GreenGrid Smart Waste Management API",
    description="API for the GreenGrid platform, providing waste classification, hotspot prediction, and routing.",
    version="1.0.0"
)

# CORS config
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For dev purposes
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(waste.router, prefix="/waste", tags=["Waste Management"])
app.include_router(dashboard.router, prefix="/dashboard", tags=["Dashboard"])
app.include_router(realtime.router, prefix="/ws", tags=["Realtime"])

@app.get("/")
def root():
    return {"message": "GreenGrid API is running!"}
