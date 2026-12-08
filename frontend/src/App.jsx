import { useEffect, useState, useMemo, useCallback } from 'react';
import { predictPassFail } from './api/predict';
import FeatureField from './components/FeatureField';
import LandingPage from './components/LandingPage';
import {
  PredictionHeroTile,
  SignalsBentoTile,
} from './components/PredictionPanel';
import {
  FEATURE_SECTIONS,
  PRESETS,
  getDefaultFormValues,
} from './data/featureSchema';
import './App.css';

export default function App() {
  // Page and form state
  const [page, setPage] = useState('landing');
  const [formData, setFormData] = useState(() => getDefaultFormValues());
  const [activePreset, setActivePreset] = useState('average');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Memoized map of sections for fast lookup (static, no deps needed)
  const sectionMap = useMemo(
    () => Object.fromEntries(FEATURE_SECTIONS.map((section) => [section.id, section])),
    []
  );

  // Handlers – memoized to avoid re‑creating functions on each render
  const handleFieldChange = useCallback((name, value) => {
    setActivePreset(null);
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleApplyPreset = useCallback((presetKey) => {
    const base = getDefaultFormValues();
    const nextData = { ...base, ...PRESETS[presetKey].values };
    setFormData(nextData);
    setActivePreset(presetKey);
  }, []);

  const runPrediction = useCallback(async (payload = formData, signal) => {
    setIsLoading(true);
    try {
      const res = await predictPassFail(payload, { signal });
      if (!signal?.aborted) {
        setResult(res);
      }
    } catch (err) {
      if (err?.name !== 'AbortError') {
        console.error(err);
      }
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, [formData]);

  // Initial prediction on form change (debounced via setTimeout)
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      predictPassFail(formData, { signal: controller.signal })
        .then((res) => {
          if (!controller.signal.aborted) {
            setResult(res);
          }
        })
        .catch((err) => {
          if (err?.name !== 'AbortError') {
            console.error(err);
          }
        });
    }, 120);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [formData]);

  if (page === 'landing') {
    return <LandingPage onRunPredictions={() => setPage('predict')} />;
  }

  const renderSectionTile = (sectionId, areaClass) => {
    const section = sectionMap[sectionId];
    if (!section) return null;
    return (
      <section key={section.id} className={`bento-card ${areaClass}`}>
        <div className="bento-card-head">
          <div>
            <span className="bento-tag">{section.fields.length} INPUTS</span>
            <h3>{section.title}</h3>
          </div>
        </div>
        <div className="bento-fields-grid">
          {section.fields.map((field) => (
            <FeatureField
              key={field.name}
              field={field}
              value={formData[field.name]}
              onChange={handleFieldChange}
            />
          ))}
        </div>
      </section>
    );
  };

  return (
    <div className="bento-page-bg">
      <div className="bento-shell">
        <header className="bento-header">
          <div className="bento-header-left">
            <button type="button" className="back-btn" onClick={() => setPage('landing')}>
              ← BACK
            </button>
            <h1>Exam Predictor</h1>
          </div>
          <div className="preset-bar">
            {Object.entries(PRESETS).map(([key, preset]) => (
              <button
                key={key}
                type="button"
                className={`preset-btn ${activePreset === key ? 'is-active' : ''}`}
                onClick={() => handleApplyPreset(key)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </header>

        <main className="bento-layout">
          <aside className="bento-sidebar">
            <PredictionHeroTile result={result} isLoading={isLoading} onPredict={() => runPrediction(formData)} />
            <SignalsBentoTile studentData={formData} />
          </aside>

          <div className="bento-main-grid">
            {renderSectionTile('academic', 'bento-academic')}
            {renderSectionTile('study', 'bento-study')}
            {renderSectionTile('wellbeing', 'bento-wellbeing')}
            {renderSectionTile('demographics', 'bento-demographics')}
          </div>
        </main>
      </div>
    </div>
  );
}
