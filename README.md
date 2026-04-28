# FairLens AI
Ensuring Fairness, Detecting Bias, and Empowering Ethical AI Decisions.

## Overview
FairLens AI is an end-to-end platform that allows organizations to upload datasets or ML models, instantly detect discriminatory patterns, and understand the problem through simple, Gemini-powered explanations. It provides automated "1-click mitigation" strategies to fix the data and generates an audit-ready fairness report.

## Tech Stack
* **Frontend:** Next.js (React), Tailwind CSS, Recharts
* **Backend:** Python, FastAPI
* **AI/ML:** Google Gemini API, Scikit-Learn, Fairlearn

## Getting Started

### Prerequisites
* Node.js and npm (for frontend)
* Python 3.10+ (for backend)
* Google Gemini API Key

### Backend Setup
1. `cd backend`
2. `pip install -r requirements.txt`
3. Set your API Key: `export GEMINI_API_KEY="your-api-key"`
4. Run server: `uvicorn main:app --reload`
The API will be available at `http://localhost:8000`

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`
The UI will be available at `http://localhost:3000`

## Hackathon Pitch & Presentation
Please see `PITCH.md` for the complete problem statement, solution overview, features, and pitch script.
