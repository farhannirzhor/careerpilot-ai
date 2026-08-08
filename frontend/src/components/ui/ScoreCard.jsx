import { getScoreColor } from '../../utils/formatters';

const ScoreCard = ({ score, label, max = 100, size = 'md' }) => {
  const color = getScoreColor(max === 10 ? (score / max) * 100 : score);
  const radius = size === 'lg' ? 54 : 40;
  const stroke = size === 'lg' ? 7 : 5;
  const svgSize = (radius + stroke) * 2;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(Math.max(score / max, 0), 1);
  const dashOffset = circumference * (1 - pct);

  const fontSize = size === 'lg' ? 22 : 16;
  const labelFontSize = size === 'lg' ? 10 : 8;

  return (
    <div className="score-ring-container">
      <svg width={svgSize} height={svgSize} style={{ transform: 'rotate(-90deg)' }}>
        {/* Track */}
        <circle
          cx={svgSize / 2}
          cy={svgSize / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth={stroke}
        />
        {/* Progress */}
        <circle
          cx={svgSize / 2}
          cy={svgSize / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          style={{
            transition: 'stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1)',
            filter: `drop-shadow(0 0 6px ${color}80)`,
          }}
        />
        {/* Score text */}
        <text
          x={svgSize / 2}
          y={svgSize / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fill={color}
          fontSize={fontSize}
          fontWeight="800"
          style={{ transform: 'rotate(90deg)', transformOrigin: '50% 50%', fontFamily: 'Inter, sans-serif' }}
        >
          {Math.round(score)}
        </text>
      </svg>
      {label && (
        <p className="score-label" style={{ fontSize: labelFontSize + 2 }}>
          {label}
        </p>
      )}
    </div>
  );
};

export default ScoreCard;
