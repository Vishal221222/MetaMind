from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from app.database import engine, Base
from app.models import models
from app.routers import auth, auth_api, pages, chat

Base.metadata.create_all(bind=engine)

app = FastAPI(title="MetaMind AI")
project_root = Path(__file__).resolve().parents[1]
frontend_dist = project_root / "frontend" / "dist"

app.mount("/static", StaticFiles(directory=project_root / "static"), name="static")
app.include_router(auth_api.router)
app.include_router(chat.router)

# A built frontend is served by FastAPI on the same origin as the API and cookies.
# During development Vite serves React and forwards /api and /static to this app.
if (frontend_dist / "index.html").is_file():
    app.mount("/assets", StaticFiles(directory=frontend_dist / "assets"), name="react-assets")

    def react_page():
        return FileResponse(frontend_dist / "index.html", headers={"Cache-Control": "no-cache"})

    for path in ["/", "/about", "/login", "/register", *[f"/{slug}" for slug in pages.TOPIC_TEMPLATES]]:
        app.add_api_route(path, react_page, methods=["GET"], include_in_schema=False)

# These provide the original pages before a frontend build and existing form POSTs.
app.include_router(auth.router)
app.include_router(pages.router)
