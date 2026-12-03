from datetime import datetime, timedelta, timezone
import hmac
from typing import Optional

from fastapi import Request, Depends
from jose import JWTError, jwt
from passlib.context import CryptContext
from sqlalchemy.orm import Session

from app.config import settings
from app.database import get_db
from app.models.models import User

pwd_context = CryptContext(schemes=["pbkdf2_sha256", "bcrypt"], deprecated="auto")


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain_password: str, stored_password: str) -> bool:
    if pwd_context.identify(stored_password):
        try:
            return pwd_context.verify(plain_password, stored_password)
        except (ValueError, TypeError):
            return False
    # The original application stored plain text. Migrate it after a successful login.
    return hmac.compare_digest(plain_password.encode("utf-8"), stored_password.encode("utf-8"))


def password_needs_upgrade(stored_password: str) -> bool:
    return not pwd_context.identify(stored_password) or pwd_context.needs_update(stored_password)


def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)


def get_current_user(request: Request, db: Session = Depends(get_db)) -> Optional[User]:
    token = request.cookies.get("access_token")
    if not token:
        return None
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        user_id = int(payload["sub"])
    except (JWTError, KeyError, TypeError, ValueError):
        return None
    return db.query(User).filter(User.id == user_id).first()
