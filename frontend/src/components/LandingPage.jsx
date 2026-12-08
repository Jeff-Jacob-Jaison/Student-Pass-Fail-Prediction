import { useState } from 'react';
import './LandingPage.css';

export default function LandingPage({ onRunPredictions }) {
  const [infoTab, setInfoTab] = useState(null);

  const toggleTab = (tab) => {
    setInfoTab((prev) => (prev === tab ? null : tab));
  };

  return (
    <div className="min-shell">
      <header className="min-nav">
        <div className="min-brand-wrap">
          <span className="min-brand">STUDENT.ML</span>
          <span className="min-version-tag">v1.8</span>
        </div>

        <div className="min-nav-right">
          <button
            type="button"
            className={`min-nav-box ${infoTab === 'model' ? 'is-active' : ''}`}
            onClick={() => toggleTab('model')}
          >
            MODEL
          </button>
          <button
            type="button"
            className={`min-nav-box ${infoTab === 'data' ? 'is-active' : ''}`}
            onClick={() => toggleTab('data')}
          >
            DATA
          </button>

          {infoTab === 'model' && (
            <div className="min-info-box">
              <strong>HistGradientBoostingClassifier</strong> — 85.35% accuracy,
              0.773 macro F1, 0.896 CV ROC-AUC.
            </div>
          )}

          {infoTab === 'data' && (
            <div className="min-info-box">
              <strong>100,000 students</strong> — 80/20 stratified split,
              leakage columns removed, 36 pre-exam features.
            </div>
          )}
        </div>
      </header>

      <main className="min-stage">
        {/* Top-left sticky note */}
        <div className="sticky-note note-tl">
          <span className="note-pin" />
          <p className="note-hand">Spot at-risk students before finals.</p>
          <div className="note-stat-row">
            <span>TEST ACCURACY</span>
            <strong>85.35%</strong>
          </div>
        </div>

        {/* Top-center mini prediction bar card */}
        <div className="collage-card card-tc">
          <div className="mini-bar-labels">
            <span className="lbl-pass">
              <i className="live-dot" /> PASS 94.2%
            </span>
            <span className="lbl-fail">FAIL 5.8%</span>
          </div>
          <div className="mini-bar-track">
            <div className="mini-bar-pass" />
            <div className="mini-bar-fail" />
          </div>
        </div>

        {/* Top-right dark ROC-AUC card */}
        <div className="collage-card card-tr-dark">
          <div className="dark-card-head">
            <span>ROC-AUC</span>
            <strong>0.896</strong>
          </div>
          <div className="dark-sparkline">
            {[38, 54, 46, 72, 65, 86, 78, 94].map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>

        {/* Far-right editorial notebook & check illustration */}
        <div className="collage-card card-mr-illus">
          <svg viewBox="0 0 180 120" className="editorial-svg" fill="none">
            <rect x="14" y="18" width="94" height="72" rx="8" fill="#ffffff" stroke="#111111" strokeWidth="2" />
            <line x1="28" y1="36" x2="92" y2="36" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="28" y1="50" x2="80" y2="50" stroke="#d4d4d8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="28" y1="64" x2="68" y2="64" stroke="#d4d4d8" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="28" y="73" width="38" height="8" rx="4" fill="#ffe838" />
            <rect x="122" y="24" width="16" height="66" rx="4" transform="rotate(10 122 24)" fill="#ffe838" stroke="#111111" strokeWidth="2" />
            <circle cx="148" cy="86" r="14" fill="#111111" />
            <path d="M143 86L146.5 89.5L153.5 82.5" stroke="#ffe838" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="illus-caption">EXAM READINESS CHECK</span>
        </div>

        {/* Mid-left bright yellow sticky note with tape */}
        <div className="sticky-note note-ml-yellow">
          <span className="note-tape" />
          <span className="note-kicker">DATASET</span>
          <strong className="note-big">100K</strong>
          <p className="note-sub">
            Zero post-exam leakage. Trained strictly on pre-exam signals.
          </p>
        </div>

        {/* Bottom-left mini sliders UI preview */}
        <div className="collage-card card-bl-ui">
          <div className="ui-row">
            <span>Attendance</span>
            <strong>95%</strong>
          </div>
          <div className="ui-slider"><span style={{ width: '95%' }} /></div>
          <div className="ui-row">
            <span>Previous GPA</span>
            <strong>3.70</strong>
          </div>
          <div className="ui-slider"><span style={{ width: '88%' }} /></div>
          <div className="ui-row">
            <span>Study / Day</span>
            <strong>4.5h</strong>
          </div>
          <div className="ui-slider"><span style={{ width: '62%' }} /></div>
        </div>

        {/* Bottom-center model comparison mini card */}
        <div className="sticky-note note-bc-bench">
          <div className="bench-head">
            <span>BENCHMARK</span>
            <strong>3 MODELS</strong>
          </div>
          <div className="bench-row">
            <span>Gradient Boosting</span>
            <strong>85.3%</strong>
          </div>
          <div className="bench-row">
            <span>Random Forest</span>
            <span>84.4%</span>
          </div>
          <div className="bench-row">
            <span>Logistic Reg.</span>
            <span>79.5%</span>
          </div>
        </div>

        {/* Bottom-right clickable layered yellow + dark card */}
        <button
          type="button"
          className="collage-stack card-br-stack"
          onClick={onRunPredictions}
        >
          <div className="stack-yellow">
            <span>36 FEATURES</span>
          </div>
          <div className="stack-dark">
            <span className="stack-tag">REAL-TIME</span>
            <strong>Bento Workspace</strong>
            <span className="stack-sub">Live slider inference →</span>
          </div>
        </button>

        {/* Centerpiece */}
        <div className="min-center">
          <h1 className="min-title">
            Know who passes
            <br />
            <span className="title-highlight">before the exam.</span>
          </h1>
          <p className="min-sub">
            Gradient Boosting trained on 100,000 student records.
            <br />
            36 pre-exam inputs. Instant pass/fail probability.
          </p>

          <div className="min-cta-wrap">
            <button
              type="button"
              className="min-cta-main"
              onClick={onRunPredictions}
            >
              <span>Run Predictions</span>
              <span className="min-cta-arrow">→</span>
            </button>
          </div>
        </div>
      </main>

      <footer className="min-footer">
        <div className="min-footer-box">
          <span>SCIKIT-LEARN 1.8</span>
          <span className="footer-sep">•</span>
          <span>FASTAPI</span>
          <span className="footer-sep">•</span>
          <span>REACT</span>
        </div>
      </footer>
    </div>
  );
}
