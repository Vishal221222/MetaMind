import ssl
import certifi
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from app.config import settings

# Use certifi's up-to-date CA bundle instead of the Windows cert store
ssl_context = ssl.create_default_context(cafile=certifi.where())

engine = create_engine(
    settings.database_url,
    connect_args={"ssl": ssl_context},
    pool_pre_ping=True,
    pool_recycle=300,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()