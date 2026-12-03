"""JSON account endpoints used by the React frontend."""
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Request, Response
from pydantic import BaseModel, Field, field_validator
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.config import settings
from app.database import get_db
from app.models.models import User
from app.services.auth_service import (
    create_access_token,
    get_current_user,
    hash_password,
    password_needs_upgrade,
    verify_password,
)

router = APIRouter(prefix="/api/auth", tags=["React accounts"])


class LoginRequest(BaseModel):
    email: str = Field(min_length=3, max_length=150)
    password: str = Field(min_length=1, max_length=1024)

    @field_validator("email")
    @classmethod
    def clean_email(cls, value: str) -> str:
        value = value.strip()
        if "@" not in value or any(character.isspace() for character in value):
            raise ValueError("Enter a valid email address.")
        return value


class RegisterRequest(LoginRequest):
    username: str = Field(min_length=1, max_length=100)
    password: str = Field(min_length=8, max_length=1024)

    @field_validator("username")
    @classmethod
    def clean_username(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("Enter your name.")
        return value.strip()


def public_user(user: User) -> dict:
    return {"id": user.id, "username": user.username, "email": user.email}


@router.get("/me")
def current_account(
    response: Response, user: Optional[User] = Depends(get_current_user)
):
    response.headers["Cache-Control"] = "no-store"
    return {"user": public_user(user) if user else None}


@router.post("/login")
def login(
    payload: LoginRequest,
    request: Request,
    response: Response,
    db: Session = Depends(get_db),
):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user or not verify_password(payload.password, user.password):
        raise HTTPException(status_code=401, detail="Wrong email or password. Please try again.")
    if password_needs_upgrade(user.password):
        user.password = hash_password(payload.password)
        db.commit()
    response.headers["Cache-Control"] = "no-store"
    response.set_cookie(
        key="access_token",
        value=create_access_token({"sub": str(user.id)}),
        httponly=True,
        samesite="lax",
        secure=request.url.scheme == "https",
        max_age=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
    )
    return {"user": public_user(user)}


@router.post("/register", status_code=201)
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    user = User(
        username=payload.username,
        email=payload.email,
        password=hash_password(payload.password),
    )
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="This email is already registered. Please log in.")
    return {"message": "Your account is ready. Please log in."}


@router.post("/logout")
def logout(response: Response):
    response.delete_cookie("access_token")
    response.headers["Cache-Control"] = "no-store"
    return {"message": "Logged out."}
