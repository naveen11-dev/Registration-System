
import re
from fastapi import HTTPException


def validate_registration_data(data):

    # First name validation
    if not re.fullmatch(r"[A-Za-z]{2,30}", data.first_name):
        raise HTTPException(
            status_code=400,
            detail="First name must contain 2-30 alphabetic characters only."
        )

    # Last name validation
    if not re.fullmatch(r"[A-Za-z]{2,30}", data.last_name):
        raise HTTPException(
            status_code=400,
            detail="Last name must contain 2-30 alphabetic characters only."
        )

    # Password validation
    password = data.password

    if not re.fullmatch(
        r"(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,20}",
        password
    ):
        raise HTTPException(
            status_code=400,
            detail="Password must be 6-20 characters and contain uppercase, lowercase, digit, and special character."
        )

    # Confirm password validation
    if data.password != data.confirm_password:
        raise HTTPException(
            status_code=400,
            detail="Password and confirm password do not match."
        )

    # Address validation
    if data.address and len(data.address) > 1000:
        raise HTTPException(
            status_code=400,
            detail="Address cannot exceed 1000 characters."
        )

    return True

from PIL import Image, UnidentifiedImageError
from fastapi import UploadFile, HTTPException
import io

async def validate_profile_image(file: UploadFile):
    if not file:
        return None

    content = await file.read()

    min_size = 50 * 1024
    max_size = 200 * 1024

    if not min_size <= len(content) <= max_size:
        raise HTTPException(
            status_code=400,
            detail="Image size must be between 50 KB and 200 KB."
        )

    try:
        image = Image.open(io.BytesIO(content))
        image_format = image.format

        if image_format not in ["GIF", "PNG", "JPEG"]:
            raise HTTPException(
                status_code=400,
                detail="Only GIF, PNG, JPG and JPEG images are allowed."
            )

        image.verify()

    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is not a valid image."
        )

    await file.seek(0)

    return content
