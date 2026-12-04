import asyncio
from typing import Literal

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, ConfigDict, Field, field_validator
from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage

from app.config import settings


router = APIRouter(
    prefix="/api/learn",
    tags=["Learn with AI"],
)

LANGUAGES = {
    "spanish": "Spanish",
    "french": "French",
    "german": "German",
    "hindi": "Hindi",
    "japanese": "Japanese",
}

UNITS = {
    "greetings": (
        "Basic greetings, saying goodbye, please, and thank you."
    ),
    "introductions": (
        "Introducing yourself, names, and simple polite introductions."
    ),
    "everyday": (
        "Simple requests involving water, food, and directions."
    ),
}


class LessonRequest(BaseModel):
    language: Literal["spanish", "french", "german", "hindi", "japanese"]
    unit: Literal["greetings", "introductions", "everyday"]


class Exercise(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    kind: Literal["meaning", "translation", "complete"]
    prompt: str = Field(min_length=5, max_length=500)
    options: list[str] = Field(min_length=4, max_length=4)
    correct_index: int = Field(ge=0, le=3, strict=True)
    explanation: str = Field(min_length=10, max_length=700)

    @field_validator("options")
    @classmethod
    def check_options(cls, options):
        cleaned = [option.strip() for option in options]

        if any(not option or len(option) > 200 for option in cleaned):
            raise ValueError("Invalid answer choice")

        if len({option.casefold() for option in cleaned}) != 4:
            raise ValueError("Duplicate answer choices")

        return cleaned


class LessonContent(BaseModel):
    title: str = Field(min_length=3, max_length=120)
    learning_tip: str = Field(min_length=10, max_length=700)
    exercises: list[Exercise] = Field(min_length=5, max_length=5)


class LessonResponse(BaseModel):
    language: str
    unit: str
    lesson: LessonContent


model = ChatOpenAI(
    model="gpt-4o-mini",
    api_key=settings.OPENAI_API_KEY,
    temperature=0.4,
    timeout=55,
    max_retries=0,
    max_tokens=3500,
)

lesson_model = model.with_structured_output(
    LessonContent,
    method="function_calling",
)


SYSTEM_PROMPT = """
Create a short introductory language lesson for an English-speaking
beginner.

Requirements:
- Exactly five exercises.
- Instructions, learning_tip, and explanations must be in English.
- Include a mixture of:
  meaning: recognize the meaning of a target-language phrase;
  translation: choose a target-language translation;
  complete: choose a missing word in a target-language sentence.
- Every exercise has exactly four distinct options and one correct answer.
- correct_index is zero-based, from 0 to 3.
- Never include option letters such as A or B in option text.
- Make prompts self-contained.
- Keep the vocabulary elementary and aligned with the requested unit.
- Teach the needed vocabulary in the learning_tip before testing it.
- Avoid ambiguous synonyms, multiple valid answers, and trick questions.
- For translations, specify politeness or context when relevant.
- Vary the location of the correct option.
- Explain the correct answer and relevant grammar briefly.
- Use standard spelling and correct accents.
- For Hindi, include Devanagari with a simple Latin transliteration
  in parentheses for target-language phrases.
- For Japanese, include Japanese script with romanization in parentheses.
- Do not claim that romanization is a pronunciation assessment.
- Use neutral everyday examples without personal or sensitive details.
- Do not invent cultural rules or describe these lessons as certified.
"""


@router.post("/language-missions", response_model=LessonResponse)
async def generate_language_lesson(payload: LessonRequest):
    try:
        lesson = await asyncio.wait_for(
            lesson_model.ainvoke(
                [
                    SystemMessage(content=SYSTEM_PROMPT),
                    HumanMessage(
                        content=(
                            f"Language: {LANGUAGES[payload.language]}\n"
                            f"Unit: {payload.unit}\n"
                            f"Scope: {UNITS[payload.unit]}"
                        )
                    ),
                ]
            ),
            timeout=60,
        )

        if not isinstance(lesson, LessonContent):
            raise ValueError("Unexpected lesson response")

        prompts = [
            " ".join(item.prompt.casefold().split())
            for item in lesson.exercises
        ]

        if len(set(prompts)) != len(prompts):
            raise ValueError("Repeated exercise")

    except asyncio.TimeoutError:
        raise HTTPException(
            status_code=504,
            detail="The lesson took too long to prepare. Please try again.",
        ) from None

    except Exception:
        raise HTTPException(
            status_code=502,
            detail="Could not prepare a complete lesson. Please try again.",
        ) from None

    return LessonResponse(
        language=payload.language,
        unit=payload.unit,
        lesson=lesson,
    )