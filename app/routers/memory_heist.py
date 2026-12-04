import asyncio
import random
from typing import Literal

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage

from app.config import settings


router = APIRouter(
    prefix="/api/learn",
    tags=["Learn with AI"],
)

rng = random.SystemRandom()

COLORS = ["blue", "green", "red", "yellow"]
OBJECTS = ["notebook", "envelope", "folder", "parcel"]
TIMES = ["2:15", "3:30", "4:45", "5:20"]
EXITS = ["north", "south", "east", "west"]


class SceneDetails(BaseModel):
    person: Literal["Maya", "Arjun", "Leena", "Kabir", "Sara", "Dev"]
    place: Literal[
        "a railway waiting room",
        "a museum lobby",
        "a university library",
        "a community art studio",
    ]
    color: Literal["blue", "green", "red", "yellow"]
    object: Literal["notebook", "envelope", "folder", "parcel"]
    time: Literal["2:15", "3:30", "4:45", "5:20"]
    exit: Literal["north", "south", "east", "west"]


class MemoryQuestion(BaseModel):
    id: str
    prompt: str
    options: list[str]
    correct_index: int
    evidence: str


class WitnessAccount(BaseModel):
    name: str
    statement: str
    question_id: str
    suggested_answer: str
    misleading: bool
    correction: str


class MemoryCase(BaseModel):
    title: str
    scene: str
    questions: list[MemoryQuestion]
    witnesses: list[WitnessAccount]


model = ChatOpenAI(
    model="gpt-4o-mini",
    api_key=settings.OPENAI_API_KEY,
    temperature=0.8,
    timeout=35,
    max_retries=0,
    max_tokens=500,
)

scene_model = model.with_structured_output(
    SceneDetails,
    method="function_calling",
)


def question(question_id, prompt, choices, correct, evidence):
    options = list(choices)
    rng.shuffle(options)

    return MemoryQuestion(
        id=question_id,
        prompt=prompt,
        options=options,
        correct_index=options.index(correct),
        evidence=evidence,
    )


@router.post("/memory-heist", response_model=MemoryCase)
async def create_memory_case():
    try:
        details = await asyncio.wait_for(
            scene_model.ainvoke(
                [
                    SystemMessage(
                        content=(
                            "Choose details for a harmless fictional memory "
                            "game. Use only the supplied schema values. "
                            "Vary your selections. Do not add a narrative."
                        )
                    ),
                    HumanMessage(
                        content=(
                            "Create one new scene configuration. "
                            f"Variation token: {rng.randrange(1000000)}"
                        )
                    ),
                ]
            ),
            timeout=40,
        )

        if not isinstance(details, SceneDetails):
            raise ValueError("Invalid scene")

    except asyncio.TimeoutError:
        raise HTTPException(
            status_code=504,
            detail="The scene took too long to prepare. Please try again.",
        ) from None

    except Exception:
        raise HTTPException(
            status_code=502,
            detail="Could not prepare the activity. Please try again.",
        ) from None

    object_sentence = (
        f"{details.person} placed a {details.color} "
        f"{details.object} on a wooden table."
    )
    time_sentence = f"The wall clock showed {details.time}."
    exit_sentence = (
        f"After speaking briefly to the receptionist, {details.person} "
        f"picked up the {details.object} and left through the "
        f"{details.exit} door."
    )

    scene = (
        f"You are observing {details.place}. "
        f"{object_sentence} "
        "A small plant stood beside the table, and rain tapped against "
        f"the windows. {time_sentence} "
        f"{exit_sentence} "
        "The receptionist then returned to reading."
    )

    questions = [
        question(
            "color",
            "What color was the object?",
            COLORS,
            details.color,
            object_sentence,
        ),
        question(
            "object",
            "Which object was placed on the table?",
            OBJECTS,
            details.object,
            object_sentence,
        ),
        question(
            "time",
            "What time did the wall clock show?",
            TIMES,
            details.time,
            time_sentence,
        ),
        question(
            "exit",
            "Which door did the person leave through?",
            EXITS,
            details.exit,
            exit_sentence,
        ),
    ]

    wrong_color = rng.choice([
        color for color in COLORS if color != details.color
    ])
    wrong_exit = rng.choice([
        direction for direction in EXITS if direction != details.exit
    ])

    witnesses = [
        WitnessAccount(
            name="Witness A",
            statement=(
                f"I remember the {wrong_color} {details.object} "
                "on the table. That detail stood out to me."
            ),
            question_id="color",
            suggested_answer=wrong_color,
            misleading=True,
            correction=(
                f"The original scene described the object as "
                f"{details.color}, not {wrong_color}."
            ),
        ),
        WitnessAccount(
            name="Witness B",
            statement=(
                f"I looked at the clock too. It showed {details.time}."
            ),
            question_id="time",
            suggested_answer=details.time,
            misleading=False,
            correction=(
                f"This account matches the original clock time: "
                f"{details.time}."
            ),
        ),
        WitnessAccount(
            name="Witness C",
            statement=(
                f"The person went out through the {wrong_exit} door. "
                "I remember watching them leave."
            ),
            question_id="exit",
            suggested_answer=wrong_exit,
            misleading=True,
            correction=(
                f"The original scene specified the {details.exit} "
                f"door, not the {wrong_exit} door."
            ),
        ),
    ]

    rng.shuffle(witnesses)

    return MemoryCase(
        title="The Waiting-Room Account",
        scene=scene,
        questions=questions,
        witnesses=witnesses,
    )