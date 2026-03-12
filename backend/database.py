# In a real app these routes would connect to MongoDB.
# Here we mock out the database setup logic for demonstration.
from motor.motor_asyncio import AsyncIOMotorClient

# Example:
# client = AsyncIOMotorClient("mongodb://localhost:27017")
# db = client.greengrid

class MockDB:
    users = []
    waste_reports = []
    smart_bins = []
    routes = []

db = MockDB()
