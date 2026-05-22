"""
MüllApp AI Service — FastAPI (setup.md §4, §12)
MVP: OpenAI Vision; returns structured waste classification for Germany.
"""
from __future__ import annotations

import base64
import json
import os
from typing import Any

from dotenv import load_dotenv
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

load_dotenv()

app = FastAPI(title="MüllApp AI API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "*").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SYSTEM_PROMPT = """You classify waste for Germany (Mülltrennung).
Always respond with JSON only:
{
  "detected_item": "short English item name",
  "bin": "human-readable bin advice in German",
  "category_slug": "one of: paper, packaging, organic, residual, glass, battery, electronics, hazardous, special",
  "confidence": 0.0-1.0,
  "explanation": "short German explanation; mention condition (clean/greasy/empty)",
  "needs_user_check": true if ambiguous
}
Use "wahrscheinlich" tone: greasy pizza box -> residual; clean -> paper.
Never claim 100% certainty. Batteries and electronics never go in household bins."""


class AiModelResponse(BaseModel):
    detected_item: str
    bin: str
    category_slug: str
    confidence: float = Field(ge=0, le=1)
    explanation: str
    needs_user_check: bool = True


class ScanResponse(BaseModel):
    result: AiModelResponse
    user_message: str


def _format_user_message(r: AiModelResponse) -> str:
    pct = int(r.confidence * 100)
    w = "wahrscheinlich " if r.needs_user_check else ""
    return (
        f"Das ist {w}{r.detected_item}. {r.bin}. "
        f"({pct}% sicher) {r.explanation}"
    )


async def _classify_with_openai(image_bytes: bytes, mime: str) -> AiModelResponse:
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise HTTPException(
            status_code=503,
            detail="OPENAI_API_KEY not set — use mock via ?mock=1 for local dev",
        )

    from openai import OpenAI

    client = OpenAI(api_key=api_key)
    b64 = base64.standard_b64encode(image_bytes).decode("ascii")
    data_url = f"data:{mime};base64,{b64}"

    completion = client.chat.completions.create(
        model=os.getenv("OPENAI_VISION_MODEL", "gpt-4o-mini"),
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {
                "role": "user",
                "content": [
                    {
                        "type": "text",
                        "text": "Classify this waste photo for German recycling rules.",
                    },
                    {"type": "image_url", "image_url": {"url": data_url}},
                ],
            },
        ],
        response_format={"type": "json_object"},
        max_tokens=500,
    )
    raw = completion.choices[0].message.content or "{}"
    data: dict[str, Any] = json.loads(raw)
    return AiModelResponse.model_validate(data)


def _mock_response() -> AiModelResponse:
    return AiModelResponse(
        detected_item="pizza box",
        bin="Blaue Tonne (Papier), wenn sauber; sonst Restmüll",
        category_slug="paper",
        confidence=0.72,
        explanation=(
            "Saerer Karton gehoert in die Papiertonne. "
            "Fettiger Karton gehoert in den Restmuell."
        ),
        needs_user_check=True,
    )


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/v1/scan", response_model=ScanResponse)
async def scan_waste(
    file: UploadFile = File(...),
    mock: bool = False,
    city: str | None = None,
) -> ScanResponse:
    if mock or os.getenv("AI_MOCK", "").lower() == "true":
        result = _mock_response()
    else:
        if not file.content_type or not file.content_type.startswith("image/"):
            raise HTTPException(status_code=400, detail="Expected an image file")
        content = await file.read()
        if len(content) > 10 * 1024 * 1024:
            raise HTTPException(status_code=400, detail="Image too large (max 10MB)")
        result = await _classify_with_openai(content, file.content_type)

    if city:
        result.explanation = f"[{city}] {result.explanation}"

    return ScanResponse(result=result, user_message=_format_user_message(result))
