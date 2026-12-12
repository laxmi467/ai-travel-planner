# ✈️ AI Travel Itinerary Planner
### *Turn any destination, budget, and travel style into a personalized day-by-day adventure in seconds.*

[![Live Demo](https://shields.io)](https://vercel.app)
[![Backend API](https://shields.io)](https://onrender.com)
[![Database](https://shields.io)](https://supabase.com)
[![AI Engine](https://shields.io)](https://groq.com)

> **🚀 Try It Live:** **[https://vercel.app](https://vercel.app)**

---

## 🧭 Quick Start Guide (First-Time Visitors)

New to the app? Follow these 3 quick steps to plan your first trip:

1. **📝 Create an Account First (`Sign Up`):**
   * On the landing page, click **`Sign Up`** at the bottom of the login card.
   * Enter any valid email format (e.g., `traveler@gmail.com`) and a password (**minimum 6 characters**), then submit.
2. **🔐 Log In to Your Dashboard (`Sign In`):**
   * Switch to **`Sign In`** and enter your registered email and password to unlock the **Smart Trip Builder**.
3. **✨ Generate, Customize & Save:**
   * Pick your destination, number of days, budget tier, travel style, group size, and interest tags—then hit **`Generate Itinerary`**.
   * *⏳ **Heads up:** Because the backend runs on Render's free tier, your very first request after an idle period may take **30–50 seconds** to wake up the server. Subsequent requests are lightning-fast!*

---

## 🌟 Why This Project Stands Out

* **🧠 Smart AI Trip Architect:** Crafts complete, realistic day-by-day plans featuring morning, afternoon, and evening activities, local transit tips, must-try food spots, stay recommendations, and estimated total costs.
* **🔄 One-Click Single-Day Regeneration:** Want street food instead of museums on Day 2? Click **`Regenerate Day`**, type your custom request, and watch AI rebuild just that day without touching the rest of your trip.
* **🔒 Private Cloud Trip Vault:** Powered by **Supabase Auth & PostgreSQL Row-Level Security (RLS)** so every user's saved itineraries stay strictly private and accessible from anywhere.
* **⚡ Modern Decoupled Architecture:** Fast, responsive **React + Vite** UI paired with an asynchronous **Python FastAPI** backend.

---

## 🛠️ Tech Stack

| Layer | Technologies | Role |
| :--- | :--- | :--- |
| **Frontend** | React, Vite, Axios, Lucide React, CSS3 | Interactive Smart Trip Builder UI & itinerary cards *(Hosted on Vercel)* |
| **Backend** | Python 3, FastAPI, Uvicorn, Pydantic, HTTPX | REST API endpoints, input validation & prompt orchestration *(Hosted on Render)* |
| **AI Engine** | Groq LLM API (Llama 3) | High-speed structured JSON itinerary & single-day generation |
| **Database & Auth** | Supabase (PostgreSQL + Auth) | User authentication & RLS-protected `jsonb` trip storage |

---

## 📂 Project Structure

```text
ai-travel-planner/
├── backend/
│   ├── main.py               # FastAPI routes, Pydantic schemas & Groq AI prompts
│   ├── requirements.txt      # Lightweight Python dependencies
│   └── .env                  # Secret API keys (excluded via .gitignore)
├── frontend/
│   ├── src/
│   │   ├── App.jsx           # Auth flow, Smart Trip Builder & Saved Trips dashboard
│   │   ├── App.css           # Custom responsive styling
│   │   ├── supabaseClient.js # Supabase client configuration
│   │   └── main.jsx          # React entry point
│   ├── package.json          # Frontend dependencies
│   └── .env                  # Public Supabase URL & key (excluded via .gitignore)
├── .gitignore
└── README.md
```

---

## 💻 Run Locally on Your Machine

### 1. Clone the Repository
```bash
git clone https://github.com
cd ai-travel-planner
```

### 2. Start the FastAPI Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create `backend/.env` and add your keys:
```env
LLAMA_API_KEY=your_groq_api_key
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_publishable_key
```

Run the backend server:
```bash
uvicorn main:app --reload
```

### 3. Start the React Frontend
Open a second terminal in the root folder:
```bash
cd frontend
npm install
```

Create `frontend/.env` and add your Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

Run the frontend dev server:
```bash
npm run dev
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Health check confirming the FastAPI backend is live |
| `POST` | `/generate-itinerary` | Generates a structured multi-day itinerary JSON from trip constraints |
| `POST` | `/regenerate-day` | Rebuilds a single day's schedule based on custom user feedback |

---

## 👩‍💻 Author

Designed & built by **Laxmi** — [@laxmi467](https://github.com)
