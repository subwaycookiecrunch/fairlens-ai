# FairLens AI Hackathon Pitch

## 1. Project Name + Tagline
**FairLens AI**
*Ensuring Fairness, Detecting Bias, and Empowering Ethical AI Decisions.*

## 2. Problem Explanation
Computer programs now make life-changing decisions: who gets a job, who gets a loan, and who receives medical care. However, when these models learn from historically biased data, they automate and amplify discrimination at scale. Companies lack an accessible, automated way to inspect datasets and models for hidden biases before they impact real people. 

## 3. Solution Overview
FairLens AI is an end-to-end platform that acts as a "spell-checker for bias." It allows organizations to upload datasets or ML models, instantly detect discriminatory patterns using advanced statistical metrics, and understand the problem through simple, Gemini-powered explanations. Finally, it provides automated "1-click mitigation" strategies to fix the data and generates an audit-ready fairness report.

## 4. Features
* **Core Features:**
  * One-click dataset upload (CSV/JSON).
  * Automated Bias Detection (Demographic Parity, Equalized Odds, Disparate Impact).
  * Gemini-Powered Explanations (Translating complex math into plain English).
  * Automated Mitigation (Reweighing, Correlation Removal).
  * Real-time Interactive Dashboard with Data Visualization.
* **Advanced Features:**
  * "What-If" Simulation (Toggle mitigation strategies and see the impact on fairness vs. accuracy).
  * PDF Audit Report Generation for compliance teams.

## 5. Architecture
* **Frontend:** Next.js (React) + Tailwind CSS + Recharts (Dynamic, glassmorphism UI).
* **API Layer:** FastAPI (Python) handles fast, asynchronous routing.
* **ML Engine:** `scikit-learn` + `fairlearn` for calculating fairness metrics and applying reweighing algorithms.
* **LLM Engine:** Google Gemini API (gemini-2.5-flash) processes the statistical output and generates human-readable explanations and recommendations.
* **Data Flow:** User Upload -> FastAPI -> ML Engine (Bias Calculation) -> Gemini API (Explanation) -> Next.js (Dashboard Display).

## 6. Tech Stack
* **Frontend:** Next.js, Tailwind CSS, Lucide React, Recharts.
* **Backend:** Python, FastAPI, Uvicorn.
* **AI/ML:** Google GenAI SDK (Gemini API), Pandas, Scikit-Learn, Fairlearn.
* **Cloud/Deployment:** Docker, Google Cloud Run.

## 7. PPT Content (Slide by Slide)
* **Slide 1: Title & Team** -> "FairLens AI: Unbiased AI Decision" | Team Name
* **Slide 2: Problem Statement** -> AI amplifies historical biases in hiring, loans, and healthcare.
* **Slide 3: Brief Solution** -> An automated platform to detect, explain, and mitigate bias using Fairlearn and Google Gemini.
* **Slide 4: Opportunities & USP** -> Uniquely combines complex ML metrics with Gemini's plain-English explanations. Accessible to HR and compliance, not just data scientists.
* **Slide 5: Features List** -> Upload, Detect, Explain (Gemini), Mitigate, Audit.
* **Slide 6: Process Flow** -> Dataset -> Bias Engine -> Gemini Analysis -> Mitigation -> Fair Model.
* **Slide 7: Wireframes** -> Upload Screen -> Dashboard Metrics -> "What-If" Mitigation Simulator.
* **Slide 8: Architecture Diagram** -> Next.js <-> FastAPI <-> Fairlearn & Gemini API.
* **Slide 9: Tech Stack** -> Next.js, FastAPI, Fairlearn, Gemini API, GCP Cloud Run.
* **Slide 10: Cost Estimation** -> $0 MVP (Local/Free Tier). Prod: ~$50/mo (Cloud Run + Gemini API usage).
* **Slide 11: MVP Snapshots** -> (Show the glassmorphism dashboard and Gemini explanation panel).
* **Slide 12: Future Scope** -> Integration with CI/CD pipelines (GitHub Actions), support for unstructured data (images/text), API for enterprise.
* **Slide 13: Links** -> GitHub Repo, Live Demo URL.

## 8. Deployment Steps
1. **Containerize:** Create a `Dockerfile` for the FastAPI backend and Next.js frontend.
2. **Push to GCR:** Push images to Google Container Registry.
3. **Deploy to Cloud Run:** `gcloud run deploy fairlens-backend --image gcr.io/...`
4. **Configure Secrets:** Add `GEMINI_API_KEY` to Cloud Run secrets.
5. **Connect:** Point the Next.js frontend URL to the deployed Cloud Run backend URL.

## 9. Demo Script
* **0:00 - 0:10:** "Welcome to FairLens AI. Let's look at a loan approval dataset."
* **0:10 - 0:20:** "I upload the CSV and select 'Gender' as the protected attribute."
* **0:20 - 0:35:** "Our engine detects a Disparate Impact Ratio of 0.72. It's biased. Notice the Gemini explanation panel here—it tells us exactly why this is happening in plain English, so our HR team can understand it."
* **0:35 - 0:50:** "Now, we click 'Auto-Mitigate'. The system applies reweighing, and boom—our Disparate Impact jumps to 0.95. The model is now fair, and we can download the audit report."

## 10. Pitch
**30-Second Pitch:**
"Every day, AI makes life-altering decisions about loans and jobs, but these models are often secretly biased. We built FairLens AI, a platform that acts as a spell-checker for bias. Using Google's Gemini API and advanced ML, we automatically detect discrimination in your datasets, explain the problem in plain English, and fix it with one click. We ensure AI remains fair and ethical for everyone."

**2-Minute Pitch:**
(Expand on the 30-sec pitch by introducing a story of a qualified applicant rejected due to biased historical data, demonstrating the UI, highlighting the unique use of Gemini for explainability, and concluding with the market opportunity for compliance software).
