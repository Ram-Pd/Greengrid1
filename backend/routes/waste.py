from fastapi import APIRouter, UploadFile, File
from schemas import ClassificationResult
from services.ml_service import predict_waste_type
import shutil
import os

router = APIRouter()

# Ensure uploads directory exists
os.makedirs("uploads", exist_ok=True)

@router.post("/upload", response_model=ClassificationResult)
async def upload_waste_image(file: UploadFile = File(...)):
    # Save file temporarily to process
    file_location = f"uploads/{file.filename}"
    with open(file_location, "wb+") as file_object:
        shutil.copyfileobj(file.file, file_object)

    # Classify the waste using ML service
    result = predict_waste_type(file_location)
    
    # Optionally clean up file after processing
    # os.remove(file_location)
    return result

@router.get("/classify")
async def classify_test():
    return {"status": "Use POST /waste/upload to classify an image."}
