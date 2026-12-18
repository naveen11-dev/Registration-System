
import os
from dotenv import load_dotenv
from pymongo import AsyncMongoClient

load_dotenv()

client = None
db = None


async def connect_to_mongo():
    global client, db

    mongo_uri = os.getenv("MONGO_URI")
    database_name = os.getenv("DATABASE_NAME", "registration_db")

    if not mongo_uri:
        raise RuntimeError("MONGO_URI is missing from .env")

    client = AsyncMongoClient(
        mongo_uri,
        serverSelectionTimeoutMS=10000
    )

    await client.admin.command("ping")

    db = client[database_name]

    print("MongoDB connected successfully!")


async def close_mongo_connection():
    global client

    if client is not None:
        await client.close()
        print("MongoDB connection closed.")

async def create_database_indexes():
    await db.users.create_index(
        "email",
        unique=True
    )
