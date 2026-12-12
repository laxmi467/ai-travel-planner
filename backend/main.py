import json
import os
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import httpx
from pydantic import BaseModel

# Load environment variables from .env
load_dotenv()

app = FastAPI(title="Personalized Travel Itinerary Planner API")

# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

GROQ_API_KEY = os.getenv("LLAMA_API_KEY")
GROQ_API_URL = "".join(["https://api.", "groq", ".com/openai/v1/chat/completions"])


# Data structure for incoming trip requests
class TripRequest(BaseModel):
  destination: str
  days: int
  budget: str  # e.g., "Budget", "Moderate", "Luxury" or specific amount
  travel_style: str  # e.g., "Solo", "Couple", "Group", "Relaxed", "Adventure"
  group_size: int = 1
  interests: list[str]  # e.g., ["Food", "Sightseeing", "Culture"]


# Data structure for regenerating a single day
class RegenerateDayRequest(BaseModel):
  destination: str
  day_number: int
  budget: str
  travel_style: str
  interests: list[str]
  feedback: str = "Give me different activities for this day"


@app.get("/")
def health_check():
  return {"status": "Backend is running!", "ai_ready": bool(GROQ_API_KEY)}


@app.post("/generate-itinerary")
async def generate_itinerary(trip: TripRequest):
  if not GROQ_API_KEY:
    raise HTTPException(
        status_code=500, detail="LLAMA_API_KEY not found in .env"
    )

  prompt = f"""
    Create a detailed {trip.days}-day travel itinerary for {trip.destination}.
    Traveler details:
    - Budget: {trip.budget}
    - Travel Style: {trip.travel_style}
    - Group Size: {trip.group_size}
    - Interests: {', '.join(trip.interests)}

    Return ONLY valid JSON with no markdown or extra text, matching this exact structure:
    {{
      "destination": "{trip.destination}",
      "summary": "Short overview of the trip",
      "estimated_total_cost": "Estimated cost string",
      "accommodation_suggestion": {{
        "name": "Hotel or area name",
        "type": "Hotel/Hostel/Resort",
        "estimated_cost_per_night": "Cost string"
      }},
      "days": [
        {{
          "day": 1,
          "theme": "Theme of the day",
          "morning": {{"activity": "Activity name", "description": "Details", "transport": "How to get there"}},
          "afternoon": {{"activity": "Activity name", "description": "Details", "transport": "How to get there"}},
          "evening": {{"activity": "Activity name", "description": "Details", "transport": "How to get there"}},
          "dining": [
            {{"meal": "Lunch", "place": "Restaurant name", "specialty": "Must-try dish"}},
            {{"meal": "Dinner", "place": "Restaurant name", "specialty": "Must-try dish"}}
          ],
          "estimated_day_cost": "Cost string"
        }}
      ]
    }}
    """

  headers = {
      "Authorization": f"Bearer {GROQ_API_KEY}",
      "Content-Type": "application/json",
  }

  payload = {
      "model": "openai/gpt-oss-120b",
      "messages": [
          {
              "role": "system",
              "content": (
                  "You are an expert travel planner AI. Always respond in"
                  " strict JSON format."
              ),
          },
          {"role": "user", "content": prompt},
      ],
      "temperature": 0.7,
      "response_format": {"type": "json_object"},
  }

  async with httpx.AsyncClient(timeout=30.0) as client:
    response = await client.post(GROQ_API_URL, headers=headers, json=payload)

  if response.status_code != 200:
    raise HTTPException(
        status_code=response.status_code, detail=f"AI API Error: {response.text}"
    )

  ai_content = response.json()["choices"][0]["message"]["content"]
  return json.loads(ai_content)


@app.post("/regenerate-day")
async def regenerate_day(req: RegenerateDayRequest):
  if not GROQ_API_KEY:
    raise HTTPException(
        status_code=500, detail="LLAMA_API_KEY not found in .env"
    )

  prompt = f"""
    Regenerate ONLY Day {req.day_number} of a trip to {req.destination}.
    Budget: {req.budget}, Style: {req.travel_style}, Interests: {', '.join(req.interests)}.
    User request/feedback: {req.feedback}.

    Return ONLY valid JSON matching this exact single-day object:
    {{
      "day": {req.day_number},
      "theme": "New theme of the day",
      "morning": {{"activity": "Activity name", "description": "Details", "transport": "How to get there"}},
      "afternoon": {{"activity": "Activity name", "description": "Details", "transport": "How to get there"}},
      "evening": {{"activity": "Activity name", "description": "Details", "transport": "How to get there"}},
      "dining": [
        {{"meal": "Lunch", "place": "Restaurant name", "specialty": "Must-try dish"}},
        {{"meal": "Dinner", "place": "Restaurant name", "specialty": "Must-try dish"}}
      ],
      "estimated_day_cost": "Cost string"
    }}
    """

  headers = {
      "Authorization": f"Bearer {GROQ_API_KEY}",
      "Content-Type": "application/json",
  }

  payload = {
      "model": "openai/gpt-oss-120b",
      "messages": [
          {
              "role": "system",
              "content": (
                  "You are an expert travel planner AI. Always respond in"
                  " strict JSON format."
              ),
          },
          {"role": "user", "content": prompt},
      ],
      "temperature": 0.8,
      "response_format": {"type": "json_object"},
  }

  async with httpx.AsyncClient(timeout=30.0) as client:
    response = await client.post(GROQ_API_URL, headers=headers, json=payload)

  if response.status_code != 200:
    raise HTTPException(
        status_code=response.status_code, detail=f"AI API Error: {response.text}"
    )

  ai_content = response.json()["choices"][0]["message"]["content"]
  return json.loads(ai_content)
