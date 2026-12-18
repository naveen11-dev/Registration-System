
import uuid
from pathlib import Path
from io import BytesIO

from PIL import Image, UnidentifiedImageError
from fastapi import HTTPException

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

ALLOWED_EXTENSIONS = {
    "GIF": ".gif",
    "PNG": ".png",
    "JPEG": ".jpg"
}


async def save_profile_image(file, content: bytes):
    try:
        image = Image.open(BytesIO(content))
        image_format = image.format
    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=400,
            detail="Invalid image file."
        )

    if image_format not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Unsupported image format."
        )

    filename = f"{uuid.uuid4().hex}{ALLOWED_EXTENSIONS[image_format]}"
    file_path = UPLOAD_DIR / filename

    with open(file_path, "wb") as image_file:
        image_file.write(content)

    return filename
