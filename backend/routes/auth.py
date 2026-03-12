from fastapi import APIRouter, HTTPException, Depends
from schemas import UserCreate, Token, User
from passlib.context import CryptContext
from database import db
import uuid

router = APIRouter()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

@router.post("/register", response_model=User)
async def register(user: UserCreate):
    # Mock registration
    for u in db.users:
        if u.email == user.email:
            raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = pwd_context.hash(user.password)
    new_user = User(
        id=str(uuid.uuid4()),
        name=user.name,
        email=user.email,
        ecopoints=0,
        location=user.location
    )
    # in memory mock save
    db.users.append(new_user)
    return new_user

@router.post("/login", response_model=Token)
async def login(user_data: dict):
    # simplified mock login for demonstration
    email = user_data.get("email")
    password = user_data.get("password")
    if not email or not password:
         raise HTTPException(status_code=400, detail="Missing email or password")
    
    # Normally check db here, we just mock a token
    return {"access_token": "mock-jwt-token", "token_type": "bearer"}
