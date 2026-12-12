AI Travel Itinerary Planner

A full-stack AI-powered travel planning web application that generates personalized, day-by-day travel itineraries tailored to a user's destination, trip duration, budget tier, travel style, group size, and personal interests.
Live Demo: https://ai-travel-planner-bay-nine.vercel.app

Features

• Smart AI Itinerary Generation: Generates structured multi-day plans including daily themes, morning/afternoon/evening activities, local transport tips, dining recommendations, accommodation suggestions, and estimated costs.
• Single-Day Customization: Regenerate any individual day of an itinerary with custom instructions without losing the rest of your trip plan.
• User Authentication: Secure sign-up, login, and session management powered by Supabase Auth.
• Cloud Trip Storage: Save, view, and delete personalized itineraries in a PostgreSQL database protected by Row-Level Security (RLS).
• Responsive Dashboard: Clean, modern interface built with React and Vite.

Tech Stack

• Frontend: React, Vite, Axios, Lucide React, CSS3 (Hosted on Vercel)
• Backend: Python, FastAPI, Uvicorn, Pydantic, HTTPX (Hosted on Render)
• AI Engine: Groq LLM API (Llama 3)
• Database & Auth: Supabase (PostgreSQL + Authentication)

Project Structure

Show Code
Download diagram SVG

Local Setup & Installation


1. Clone the Repository

bash
git clone https://github.com/laxmi467/ai-travel-planner.git
cd ai-travel-planner
Use code with caution.

2. Backend Setup (FastAPI)

bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
Use code with caution.
Create a .env file inside backend/ with your credentials:
env
LLAMA_API_KEY=your_groq_api_key
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_publishable_key
Use code with caution.
Start the FastAPI server:
bash
uvicorn main:app --reload
Use code with caution.

3. Frontend Setup (React + Vite)

Open a new terminal and navigate to frontend/:
bash
cd frontend
npm install
Use code with caution.
Create a .env file inside frontend/:
env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
Use code with caution.
Start the development server:
bash
npm run dev
Use code with caution.

API Endpoints


Method	Endpoint	Description
GET
	/	Health check endpoint
POST
	/generate-itinerary	Generates a full multi-day JSON itinerary from user preferences
POST
	/regenerate-day	Regenerates a single specified day based on custom user feedback


Author

Built by Laxmi (https://github.com/laxmi467)
