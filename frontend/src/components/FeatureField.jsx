import React, { useCallback } from 'react';

const FeatureField = React.memo(function FeatureField({ field, value, onChange }) {
  const handleNumberChange = useCallback((raw) => {
    const parsed = Number(raw);
    if (!Number.isNaN(parsed)) {
      onChange(field.name, parsed);
    }
  }, [field.name, onChange]);

  if (field.type === 'select') {
    return (
      <label className="field-card">
        <span className="field-label">{field.label}</span>
        <select
          className="field-select"
          value={value}
          onChange={(e) => onChange(field.name, e.target.value)}
        >
          {field.options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </label>
    );
  }

  if (field.type === 'boolean') {
    const checked = value === 1;
    return (
      <label className="field-card field-toggle-row">
        <span className="field-label">{field.label}</span>
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          className={`toggle-btn ${checked ? 'is-on' : ''}`}
          onClick={() => onChange(field.name, checked ? 0 : 1)}
        >
          <span className="toggle-thumb" />
          <span className="toggle-text">{checked ? 'Yes' : 'No'}</span>
        </button>
      </label>
    );
  }

  return (
    <div className="field-card">
      <div className="field-header">
        <span className="field-label">{field.label}</span>
        <input
          type="number"
          className="field-number"
          min={field.min}
          max={field.max}
          step={field.step}
          value={value}
          onChange={(e) => handleNumberChange(e.target.value)}
        />
      </div>
      <input
        type="range"
        className="field-slider"
        min={field.min}
        max={field.max}
        step={field.step}
        value={value}
        onChange={(e) => handleNumberChange(e.target.value)}
      />
      <div className="field-bounds">
        <span>{field.min}</span>
        <span>{field.max}</span>
      </div>
    </div>
  );
});

export default FeatureField;