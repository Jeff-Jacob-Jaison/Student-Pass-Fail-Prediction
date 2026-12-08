const API_BASE_URL =
  import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '/api' : 'http://localhost:8000');

/**
 * Local heuristic fallback used only when no Python backend is running yet.
 * Lets the user test the React UI before wiring up FastAPI.
 */
function simulatePrediction(student) {
  let score = 0;
  score += ((student.previous_exam_score - 65) / 35) * 1.4;
  score += ((student.previous_gpa - 2.5) / 1.5) * 0.9;
  score += ((student.attendance_percentage - 75) / 25) * 0.9;
  score += ((student.assignment_completion_rate - 65) / 35) * 0.7;
  score += ((student.study_hours_per_day - 2.5) / 4) * 0.6;
  score += ((student.exam_preparation_days - 12) / 18) * 0.35;
  score += ((student.practice_tests_completed - 5) / 15) * 0.3;
  score += student.sleep_hours >= 6.5 && student.sleep_hours <= 9 ? 0.25 : -0.25;
  score -= ((student.exam_anxiety_level - 6) / 4) * 0.25;
  score -= ((student.stress_level - 7) / 3) * 0.2;

  if (student.study_consistency === 'High') score += 0.3;
  if (student.study_consistency === 'Low') score -= 0.3;
  if (student.motivation_level === 'High') score += 0.25;
  if (student.motivation_level === 'Low') score -= 0.25;
  if (student.exam_difficulty === 'Hard') score -= 0.25;
  if (student.exam_difficulty === 'Easy') score += 0.2;

  const passProbability = 1 / (1 + Math.exp(-(score + 0.85)));
  const failProbability = 1 - passProbability;

  return {
    prediction: passProbability >= 0.5 ? 'Pass' : 'Fail',
    pass_probability: Number(passProbability.toFixed(4)),
    fail_probability: Number(failProbability.toFixed(4)),
    source: 'demo',
  };
}

export async function predictPassFail(studentData, { forceDemo = false, signal } = {}) {
  if (forceDemo) {
    return simulatePrediction(studentData);
  }

  try {
    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(studentData),
      signal,
    });

    if (!response.ok) {
      throw new Error(`API returned ${response.status}`);
    }

    const data = await response.json();
    return {
      ...data,
      source: 'api',
    };
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw err;
    }
    return simulatePrediction(studentData);
  }
}
