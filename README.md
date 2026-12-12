AI Travel Itinerary Planner

A full-stack web application that generates personalized, day-by-day travel itineraries powered by AI. Users can customize trips by destination, duration, budget tier, travel style, group size, and interests, regenerate individual days on demand, and securely save itineraries to their personal dashboard.

Live Demo

• Live Frontend (Vercel): https://ai-travel-planner-bay-nine.vercel.app
• Live Backend API (Render): https://ai-travel-planner-7ehi.onrender.com
(Note: The backend runs on Render's free tier, so the first request after 15 minutes of inactivity may take ~30 seconds to wake up the server.)

Key Features

• User Authentication: Secure sign-up and sign-in powered by Supabase Auth.
• Smart Trip Builder: Generates tailored 1–10 day itineraries based on destination, budget tier, travel style, group size, and selected interests (Food, Sightseeing, Culture, Adventure, Relaxation, Shopping, Nightlife).
• Single-Day Regeneration: Customize or refresh any individual day of an itinerary with specific instructions without losing the rest of the plan.
• Cost & Accommodation Estimates: Displays estimated total trip cost, daily cost breakdowns, local transport suggestions, dining recommendations, and stay options.
• Cloud Trip Management: Save, view, and delete itineraries in a PostgreSQL database protected by Supabase Row-Level Security (RLS).

Tech Stack


Frontend

• React (Vite)
• Axios
• Lucide React Icons
• Supabase JS Client
• Hosted on Vercel

Backend

• Python 3 & FastAPI
• Groq LLM API (via HTTPX)
• Pydantic & Python-Dotenv
• Hosted on Render

Database & Authentication

• Supabase (PostgreSQL + Authentication + Row-Level Security)

Project Structure

Show Code
Download diagram SVG

Local Setup & Installation


1. Clone the Repository

bash
git clone https://github.com/laxmi467/ai-travel-planner.git
cd ai-travel-planner
Use code with caution.

2. Backend Setup

bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
# source venv/bin/activate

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

3. Frontend Setup

Open a new terminal in the root folder:
bash
cd frontend
npm install
Use code with caution.
Create a .env file inside frontend/ with your Supabase credentials:
env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
Use code with caution.
Start the React development server:
bash
npm run dev
Use code with caution.

Author

Developed by Laxmi (GitHub: @laxmi467)
