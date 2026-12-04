from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.database import engine, Base
from app.models import models
from app.routers import auth, auth_api, pages, chat
from app.routers import alternate_history
from app.routers import philosophy_debate
from app.routers import quiz
from app.routers import psychology
from app.routers import memory_heist
from app.routers import invent_language
from app.routers import language_missions
from app.ai_limits import AIRequestLimits
Base.metadata.create_all(bind=engine)

app = FastAPI(title="MetaMind AI")
app.add_middleware(
    AIRequestLimits,
    per_minute=20,
    per_day=100,
    concurrent=3,
)
project_root = Path(__file__).resolve().parents[1]
frontend_dist = project_root / "frontend" / "dist"

app.mount("/static", StaticFiles(directory=project_root / "static"), name="static")
app.include_router(auth_api.router)
app.include_router(chat.router)
app.include_router(alternate_history.router)
app.include_router(philosophy_debate.router)
app.include_router(quiz.router)
app.include_router(psychology.router)
app.include_router(memory_heist.router)
app.include_router(invent_language.router)
app.include_router(language_missions.router)

if (frontend_dist / "index.html").is_file():
    app.mount("/assets", StaticFiles(directory=frontend_dist / "assets"), name="react-assets")

    def react_page():
        return FileResponse(frontend_dist / "index.html", headers={"Cache-Control": "no-cache"})

    for path in [
    "/",
    "/about",
    "/login",
    "/register",
    "/learn-with-ai",
    "/learn-with-ai/alternate-history",
    "/learn-with-ai/philosophy-debate",
    "/learn-with-ai/quiz",
    "/learn-with-ai/psychology",
    "/learn-with-ai/chess",
    "/learn-with-ai/memory-heist",
    "/learn-with-ai/invent-language",
    "/learn-with-ai/languages",
    *[f"/{slug}" for slug in pages.TOPIC_TEMPLATES],]:
        app.add_api_route(
        path,
        react_page,
        methods=["GET"],
        include_in_schema=False,
    )

app.include_router(auth.router)
app.include_router(pages.router)
