"""FastAPI backend serving the student pass/fail prediction model."""

from pathlib import Path
from typing import Literal
import joblib
import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "student_pass_fail_model.pkl"

model = joblib.load(MODEL_PATH)

app = FastAPI(
    title="Student Pass/Fail Predictor API",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class StudentFeatures(BaseModel):
    age: int = Field(..., ge=14, le=20)
    gender: Literal["Female", "Male", "Other"]
    education_level: Literal["High School", "Undergraduate"]
    school_type: Literal["Charter", "Private", "Public"]
    family_income: Literal["High", "Low", "Lower-Middle", "Middle", "Upper-Middle"]
    parent_education: Literal["Associate", "Bachelor", "Doctorate", "High School", "Master"]
    urban_rural: Literal["Rural", "Suburban", "Urban"]
    previous_exam_score: float = Field(..., ge=30, le=100)
    previous_gpa: float = Field(..., ge=1.0, le=4.0)
    attendance_percentage: float = Field(..., ge=0, le=100)
    assignment_completion_rate: float = Field(..., ge=0, le=100)
    class_participation: Literal["High", "Low", "Medium"]
    study_hours_per_day: float = Field(..., ge=0, le=24)
    self_study_hours: float = Field(..., ge=0, le=24)
    private_tuition: int = Field(..., ge=0, le=1)
    online_learning_hours: float = Field(..., ge=0, le=24)
    study_consistency: Literal["High", "Low", "Medium"]
    study_environment: Literal["Moderate", "Noisy", "Quiet"]
    study_method: Literal["Flashcards", "Group Study", "Practice Tests", "Self-Reading", "Summarizing"]
    revision_frequency: Literal["Daily", "Rarely", "Weekly"]
    practice_tests_completed: int = Field(..., ge=0, le=100)
    notes_quality: Literal["Average", "Excellent", "Poor"]
    sleep_hours: float = Field(..., ge=0, le=24)
    sleep_quality: Literal["Excellent", "Fair", "Good", "Poor"]
    daily_screen_time: float = Field(..., ge=0, le=24)
    physical_activity_hours: float = Field(..., ge=0, le=24)
    break_frequency: Literal["Frequently", "Occasionally", "Rarely"]
    stress_level: int = Field(..., ge=1, le=10)
    motivation_level: Literal["High", "Low", "Medium"]
    internet_access: int = Field(..., ge=0, le=1)
    device_availability: Literal["Dedicated", "Shared"]
    educational_app_usage: Literal["High", "Low", "Moderate"]
    online_course_hours: float = Field(..., ge=0, le=24)
    exam_difficulty: Literal["Easy", "Hard", "Medium"]
    exam_preparation_days: int = Field(..., ge=1, le=365)
    exam_anxiety_level: float = Field(..., ge=1, le=10)


class PredictionResponse(BaseModel):
    prediction: Literal["Pass", "Fail"]
    pass_probability: float
    fail_probability: float


@app.get("/health")
@app.get("/api/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/predict", response_model=PredictionResponse)
@app.post("/api/predict", response_model=PredictionResponse)
def predict(student: StudentFeatures) -> PredictionResponse:
    input_df = pd.DataFrame([student.model_dump()])
    pred_class = int(model.predict(input_df)[0])
    probabilities = model.predict_proba(input_df)[0]

    return PredictionResponse(
        prediction="Pass" if pred_class == 1 else "Fail",
        fail_probability=round(float(probabilities[0]), 4),
        pass_probability=round(float(probabilities[1]), 4),
    )
