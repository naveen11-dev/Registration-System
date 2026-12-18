
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from pydantic import ValidationError

from app.schemas.user_schema import UserCreate
from app.utils.validation import (
    validate_registration_data,
    validate_profile_image
)
from app.utils.security import hash_password
from app.utils.file_handler import save_profile_image
from app.models.user import create_user_document
from app.config import database
router = APIRouter(prefix="/users", tags=["Users"])


@router.post("/register")
async def register_user(
    first_name: str = Form(...),
    last_name: str = Form(...),
    email: str = Form(...),
    gender: str = Form(...),
    phone_number: str = Form(...),
    password: str = Form(...),
    confirm_password: str = Form(...),
    address: str = Form(""),
    profile_image: UploadFile | None = File(None)
):
    try:
        user_data = UserCreate(
            first_name=first_name,
            last_name=last_name,
            email=email,
            gender=gender,
            phone_number=phone_number,
            password=password,
            confirm_password=confirm_password,
            address=address or None
        )
    except ValidationError as exc:
        raise HTTPException(status_code=422, detail=exc.errors())

    validate_registration_data(user_data)

    existing_user = await database.db.users.find_one(
        {"email": str(user_data.email).lower()}
    )

    if existing_user:
        raise HTTPException(
            status_code=409,
            detail="Email is already registered."
        )

    image_content = await validate_profile_image(profile_image) if profile_image else None

    image_filename = None

    if image_content:
        image_filename = await save_profile_image(
            profile_image,
            image_content
        )

    hashed_password = hash_password(user_data.password)

    user_document = create_user_document(
        user_data,
        hashed_password,
        image_filename
    )

    try:
        result = await database.db.users.insert_one(user_document)
    except Exception:
        if image_filename:
            import os
            os.remove(f"uploads/{image_filename}")
        raise HTTPException(
            status_code=500,
            detail="Unable to register user."
        )

    return {
        "success": True,
        "message": "User registered successfully.",
        "user_id": str(result.inserted_id)
    }
