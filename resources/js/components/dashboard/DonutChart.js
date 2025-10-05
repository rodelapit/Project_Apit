import React from 'react';

const DonutChart = ({ title, labels, data, colors }) => {
  const total = data.reduce((a, b) => a + b, 0);
  let cumulative = 0;
  const circles = data.map((value, i) => {
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const percent = value / total;
    const offset = circumference * cumulative;
    cumulative += percent;
    return (
      <circle
        key={i}
        r={radius}
        cx={50}
        cy={50}
        fill="transparent"
        stroke={colors[i]}
        strokeWidth={18}
        strokeDasharray={`${circumference * percent} ${circumference - circumference * percent}`}
        strokeDashoffset={-offset}
      />
    );
  });

  return (
    <div className="donut-chart">
      <div className="donut-title">{title}</div>
      <svg width="120" height="120" viewBox="0 0 100 100">
        {circles}
        <circle r={32} cx={50} cy={50} fill="#fff" />
      </svg>
      <ul className="donut-legend">
        {labels.map((label, i) => (
          <li key={i}>
            <span className="legend-color" style={{ background: colors[i] }}></span>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DonutChart;
