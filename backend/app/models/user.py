
from datetime import datetime, timezone


def create_user_document(data, hashed_password, profile_image=None):
    return {
        "first_name": data.first_name,
        "last_name": data.last_name,
        "email": str(data.email).lower(),
        "gender": data.gender,
        "phone_number": data.phone_number,
        "password": hashed_password,
        "address": data.address,
        "profile_image": profile_image,
        "created_at": datetime.now(timezone.utc)
    }
