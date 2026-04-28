from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import pandas as pd
import io

from data_utils import detect_bias, mitigate_bias, generate_dummy_data
from gemini_service import explain_metrics

app = FastAPI(title="FairLens AI API", description="API for detecting and mitigating AI bias")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class BiasDetectRequest(BaseModel):
    protected_attribute: str
    target_variable: str
    positive_label: int = 1

class MitigationRequest(BaseModel):
    protected_attribute: str
    target_variable: str
    strategy: str = "reweighing"

# In-memory storage for the MVP
data_store = {
    "df": None
}

@app.on_event("startup")
async def startup_event():
    # Load dummy data on startup
    data_store["df"] = generate_dummy_data()

@app.get("/")
def read_root():
    return {"message": "Welcome to FairLens AI API"}

@app.post("/api/upload")
async def upload_dataset(file: UploadFile = File(...)):
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only CSV files are supported.")
    
    contents = await file.read()
    try:
        df = pd.read_csv(io.StringIO(contents.decode('utf-8')))
        data_store["df"] = df
        return {
            "message": "Dataset uploaded successfully", 
            "rows": len(df), 
            "columns": list(df.columns)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/detect")
def run_detection(request: BiasDetectRequest):
    df = data_store.get("df")
    if df is None:
        raise HTTPException(status_code=400, detail="No dataset uploaded.")
    
    if request.protected_attribute not in df.columns or request.target_variable not in df.columns:
        raise HTTPException(status_code=400, detail="Protected attribute or target variable not found in dataset.")
    
    metrics = detect_bias(df, request.protected_attribute, request.target_variable, request.positive_label)
    return {"metrics": metrics}

@app.post("/api/explain")
def run_explanation(metrics: dict):
    try:
        explanation = explain_metrics(metrics)
        return {"explanation": explanation}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Gemini API Error: {str(e)}")

@app.post("/api/mitigate")
def run_mitigation(request: MitigationRequest):
    df = data_store.get("df")
    if df is None:
        raise HTTPException(status_code=400, detail="No dataset uploaded.")
        
    mitigated_metrics = mitigate_bias(df, request.protected_attribute, request.target_variable, request.strategy)
    return {"mitigated_metrics": mitigated_metrics}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
