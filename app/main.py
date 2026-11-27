from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from app.database import engine, Base
from app.models import models  
from app.routers import auth, pages
from app.routers import auth, pages, chat
Base.metadata.create_all(bind=engine)

app = FastAPI(title="MetaMind AI")

app.mount("/static", StaticFiles(directory="static"), name="static")
app.include_router(auth.router)
app.include_router(auth.router)
app.include_router(chat.router)   
app.include_router(pages.router)
app.include_router(pages.router)