import { getScoreColor, getMetricColor } from '../../utils/formatters';

const ProgressBar = ({ value, max = 100, label, showValue = true, colorMode = 'score' }) => {
  const pct = Math.min(Math.max((value / max) * 100, 0), 100);
  const color =
    colorMode === 'metric'
      ? getMetricColor(value)
      : getScoreColor(max === 10 ? pct : value);

  return (
    <div style={{ width: '100%' }}>
      {(label || showValue) && (
        <div
          className="flex justify-between items-center"
          style={{ marginBottom: 6 }}
        >
          {label && (
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>
              {label}
            </span>
          )}
          {showValue && (
            <span style={{ fontSize: '0.8rem', color, fontWeight: 700 }}>
              {Math.round(value)}{max === 100 ? '%' : `/${max}`}
            </span>
          )}
        </div>
      )}
      <div className="progress-bar-container">
        <div
          className="progress-bar-fill"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${color}cc, ${color})`,
            boxShadow: `0 0 8px ${color}60`,
          }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
