import json
from typing import Optional
from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from pydantic import BaseModel


from app.agents.graph import metamind_graph
from app.models.models import User
from app.services.auth_service import get_current_user

router = APIRouter(prefix="/api", tags=["Chat"])


class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = "guest"


@router.post("/chat")
async def chat_endpoint(
    payload: ChatRequest,
    user: Optional[User] = Depends(get_current_user),
):
    thread_id = f"user-{user.id}" if user else f"guest-{payload.session_id}"
    config = {"configurable": {"thread_id": thread_id}}

    async def event_generator():
        async for mode, data in metamind_graph.astream(
            {"question": payload.message},
            config=config,
            stream_mode=["messages", "updates"],
        ):

            if mode == "messages":
                chunk, metadata = data
                if metadata.get("langgraph_node") == "synthesizer" and chunk.content:
                    yield f"data: {json.dumps({'token': chunk.content})}\n\n"
            elif mode == "updates" and "guardrail" in data:
                guardrail_msg = data["guardrail"].get("answer", "")
                if guardrail_msg:
                    yield f"data: {json.dumps({'token': guardrail_msg})}\n\n"

        yield "data: [DONE]\n\n"

    return StreamingResponse(event_generator(), media_type="text/event-stream")