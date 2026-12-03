from typing import Optional
from fastapi import APIRouter, Request, Depends, HTTPException
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates

from app.models.models import User
from app.services.auth_service import get_current_user

router = APIRouter(tags=["Pages"])
templates = Jinja2Templates(directory="templates")

TOPIC_TEMPLATES = {
    "psychology": "pysc.html",
    "philosophy": "philosophy.html",
    "economics": "economics.html",
    "gametheory": "gameth.html",
    "historiography": "hist.html",
    "evolutionary-biology": "eb.html",
    "anthropology": "anthropology.html",
    "systems-thinking": "systems-thinking.html",
    "linguistics": "linguistics.html",
    "semiotics": "semiotics.html",
    "ai-ethics": "ai-ethics.html",
}


@router.get("/", response_class=HTMLResponse)
def home(request: Request, user: Optional[User] = Depends(get_current_user)):
    return templates.TemplateResponse(
        request=request, name="home.html", context={"user": user}
    )

@router.get("/about", response_class=HTMLResponse)
def about_page(request: Request, user: Optional[User] = Depends(get_current_user)):
    return templates.TemplateResponse(
        request=request, name="about.html", context={"user": user}
    )
@router.get("/{topic_slug}", response_class=HTMLResponse)
def topic_page(
    topic_slug: str,
    request: Request,
    user: Optional[User] = Depends(get_current_user),
):
    template_name = TOPIC_TEMPLATES.get(topic_slug.lower())
    if not template_name:
        raise HTTPException(status_code=404, detail="Topic not found")

    return templates.TemplateResponse(
        request=request, name=template_name, context={"user": user}
    )