import { useState } from 'react';

function getKeyInsights(student) {
  const insights = [];

  if (student.previous_exam_score >= 75) {
    insights.push({ type: 'positive', text: `Strong prior exam score (${student.previous_exam_score})` });
  } else if (student.previous_exam_score < 55) {
    insights.push({ type: 'risk', text: `Low prior exam score (${student.previous_exam_score})` });
  }

  if (student.attendance_percentage >= 85) {
    insights.push({ type: 'positive', text: `High attendance (${student.attendance_percentage}%)` });
  } else if (student.attendance_percentage < 70) {
    insights.push({ type: 'risk', text: `Low attendance (${student.attendance_percentage}%)` });
  }

  if (student.previous_gpa >= 3.2) {
    insights.push({ type: 'positive', text: `Solid GPA (${student.previous_gpa.toFixed(2)})` });
  } else if (student.previous_gpa < 2.2) {
    insights.push({ type: 'risk', text: `Low GPA (${student.previous_gpa.toFixed(2)})` });
  }

  if (student.study_hours_per_day >= 3.5) {
    insights.push({ type: 'positive', text: `Consistent study (${student.study_hours_per_day} hrs/day)` });
  } else if (student.study_hours_per_day < 1.5) {
    insights.push({ type: 'risk', text: `Limited study (${student.study_hours_per_day} hrs/day)` });
  }

  if (student.exam_anxiety_level >= 8.5) {
    insights.push({ type: 'risk', text: `High exam anxiety (${student.exam_anxiety_level}/10)` });
  }

  return insights.slice(0, 4);
}

export function PredictionHeroTile({ result, isLoading, onPredict }) {
  const isPass = result?.prediction === 'Pass';
  const passPct = result ? Math.round(result.pass_probability * 1000) / 10 : 0;
  const failPct = result ? Math.round(result.fail_probability * 1000) / 10 : 0;

  return (
    <div className="bento-card bento-hero-tile">
      <div className="hero-tile-top">
        <div>
          <span className="hero-tile-kicker">OUTCOME</span>
          <h2>Prediction</h2>
        </div>
        <span className={`source-pill ${result?.source === 'api' ? 'is-live' : 'is-demo'}`}>
          {result?.source === 'api' ? 'LIVE API' : 'DEMO'}
        </span>
      </div>

      {result && (
        <div className="hero-outcome-row">
          <div className="hero-score-block">
            <span className="hero-score-label">Pass Likelihood</span>
            <div className={`hero-score-value ${isPass ? 'is-pass' : 'is-fail'}`}>{passPct}%</div>
          </div>
          <span className={`outcome-badge ${isPass ? 'is-pass' : 'is-fail'}`}>
            {result.prediction.toUpperCase()}
          </span>
        </div>
      )}

      {result && (
        <div className="hero-bars">
          <div className="prob-row">
            <span className="prob-label-pass">Pass <strong>{passPct}%</strong></span>
            <span className="prob-label-fail">Fail <strong>{failPct}%</strong></span>
          </div>
          <div className="prob-split-track">
            <div
              className="prob-split-pass"
              style={{ width: `${Math.min(100, Math.max(0, passPct))}%` }}
            />
            <div
              className="prob-split-fail"
              style={{ width: `${Math.min(100, Math.max(0, failPct))}%` }}
            />
          </div>
        </div>
      )}

      <div className="hero-tile-footer">
        <span className="hero-tile-note">
          {result?.source === 'api' ? 'HistGradientBoosting' : 'Demo preview'}
        </span>
        <button
          type="button"
          className="hero-refresh-btn"
          onClick={onPredict}
          disabled={isLoading}
        >
          {isLoading ? 'Updating...' : 'Refresh'}
        </button>
      </div>
    </div>
  );
}

export function SignalsBentoTile({ studentData }) {
  const [copied, setCopied] = useState(false);
  const [showJson, setShowJson] = useState(false);
  const insights = getKeyInsights(studentData);

  const handleCopyJson = async () => {
    await navigator.clipboard.writeText(JSON.stringify(studentData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bento-card bento-signals-tile">
      <div className="bento-card-head">
        <div>
          <span className="bento-tag">SIGNALS</span>
          <h3>Key Factors</h3>
        </div>
        <span className="bento-count">36</span>
      </div>

      {insights.length > 0 ? (
        <ul className="insights-list">
          {insights.map((item, idx) => (
            <li key={idx} className={`insight-item is-${item.type}`}>
              <span className="insight-dot" />
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="signals-empty">
          Balanced profile—adjust academic or study metrics to highlight strong or risk signals.
        </p>
      )}

      <div className="payload-block">
        <div className="payload-actions">
          <button
            type="button"
            className="ghost-btn"
            onClick={() => setShowJson((prev) => !prev)}
          >
            {showJson ? 'Hide JSON Payload' : 'Inspect 36-Feature JSON'}
          </button>
          <button type="button" className="ghost-btn" onClick={handleCopyJson}>
            {copied ? 'Copied!' : 'Copy JSON'}
          </button>
        </div>
        {showJson && (
          <pre className="payload-pre">{JSON.stringify(studentData, null, 2)}</pre>
        )}
      </div>
    </div>
  );
}
