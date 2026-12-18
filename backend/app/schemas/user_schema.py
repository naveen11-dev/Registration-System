
from pydantic import BaseModel, EmailStr, Field
from typing import Optional, Literal


class UserCreate(BaseModel):
    first_name: str = Field(min_length=2, max_length=30)
    last_name: str = Field(min_length=2, max_length=30)
    email: EmailStr = Field(max_length=300)
    gender: Literal["Male", "Female"]
    phone_number: str = Field(pattern=r"^[0-9]{10}$")
    password: str = Field(min_length=6, max_length=20)
    confirm_password: str
    address: Optional[str] = Field(default=None, max_length=1000)
