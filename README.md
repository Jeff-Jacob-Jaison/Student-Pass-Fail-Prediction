# STUDENT.ML — Student Pass / Fail Predictor

An end-to-end machine learning web application that predicts whether a student will **Pass** or **Fail** an upcoming exam using **36 pre-exam features** across academic performance, study habits, wellbeing, and demographics.

Trained on **100,000 student records** with strict data-leakage prevention, served through a **FastAPI** inference backend, and paired with an interactive **React + Vite** Bento-grid workspace.

---

## Key Highlights

- **Leakage-Free Training**: Drops 7 post-exam/target-leaking columns (`student_id`, `exam_score`, `performance_grade`, `performance_level`, `questions_attempted`, `questions_correct`, `time_management_score`) so predictions rely solely on pre-exam signals.
- **Model Benchmarking**: Evaluates **Logistic Regression**, **Random Forest**, and **HistGradientBoostingClassifier** using an 80/20 stratified split and 5-fold stratified cross-validation.
- **Best Model**: `HistGradientBoostingClassifier` (`85.35%` test accuracy, `0.773` macro F1, `0.896` CV ROC-AUC).
- **Live Interactive UI**:
  - Editorial landing page with model & dataset summaries.
  - Sticky-header, sticky-sidebar Bento workspace with 36 real-time sliders, selects, and toggles.
  - Instant pass/fail probability updates, key signal insights, student presets (*Strong*, *Average*, *At-Risk*), and 36-feature JSON payload inspector.
  - Graceful local demo fallback if the backend API is offline.

---

## Project Structure

```text
Student/
├── app.py                                # FastAPI backend (/health, /predict)
├── train.py                              # Model benchmarking, training & export script
├── Student.ipynb                         # Exploratory notebook & experiments (Colab)
├── requirements.txt                      # Python dependencies
├── student_pass_fail_model.pkl           # Serialized scikit-learn Pipeline
├── student_exam_performance_100k.csv     # 100k-row training dataset
├── student_performance_prediction_40k.csv
├── Student_ML_Project_Documentation.pdf  # Detailed project documentation
└── frontend/                             # React + Vite frontend
    ├── index.html
    ├── package.json
    ├── public/
    │   └── favicon.svg
    └── src/
        ├── App.jsx                       # Main app & Bento prediction workspace
        ├── App.css
        ├── api/
        │   └── predict.js                # FastAPI client with demo fallback
        ├── components/
        │   ├── FeatureField.jsx          # Memoized slider / select / toggle field
        │   ├── LandingPage.jsx           # Landing page
        │   ├── LandingPage.css
        │   └── PredictionPanel.jsx       # Sticky Prediction Hero & Key Factors tiles
        └── data/
            └── featureSchema.js          # 36-feature schema, defaults & presets
```

---

## Tech Stack

- **Machine Learning**: `scikit-learn 1.8.0`, `pandas 2.3.3`, `numpy 2.4.1`, `joblib 1.5.3`
- **Backend API**: `FastAPI 0.128.8`, `uvicorn 0.40.0`, `Pydantic`
- **Frontend**: `React 19.3.1`, `Vite 8.4.0`, `oxlint`

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Jeff-Jacob-Jaison/Student-Pass-Fail-Prediction.git
cd Student-Pass-Fail-Prediction
```

### 2. Run the FastAPI Backend

```bash
pip install -r requirements.txt
uvicorn app:app --reload --port 8000
```

- Health check: `GET http://localhost:8000/health`
- Prediction endpoint: `POST http://localhost:8000/predict`
- Interactive API docs: `http://localhost:8000/docs`

### 3. Run the React Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### 4. (Optional) Retrain the Model

```bash
python train.py
```

This benchmarks all candidate pipelines, prints evaluation metrics, and exports `student_pass_fail_model.pkl`.

---

## API Reference

### `GET /health`
Returns service status:
```json
{ "status": "ok" }
```

### `POST /predict`
Accepts the 36 pre-exam student features as JSON and returns:
```json
{
  "prediction": "Pass",
  "pass_probability": 0.8812,
  "fail_probability": 0.1188
}
```
