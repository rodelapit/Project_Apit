import React, { useEffect, useState, useRef } from 'react';

const DonutChart = ({ title, labels: initialLabels = [], data: initialData = [], colors: initialColors = [], fetchUrl = null, pollInterval = 15000 }) => {
  const [labels, setLabels] = useState(initialLabels);
  const [data, setData] = useState(initialData);
  const [colors, setColors] = useState(initialColors);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    const fetchData = async () => {
      if (!fetchUrl) return;
      try {
        const res = await fetch(fetchUrl);
        if (!res.ok) throw new Error('Network response was not ok');
        const json = await res.json();
        if (!mounted.current) return;
        if (json.labels && json.data) {
          setLabels(json.labels);
          setData(json.data);
          if (json.colors) setColors(json.colors);
        }
      } catch (e) {
        // silently fail - keep static data
        console.error('Failed to fetch chart data', e);
      }
    };

    // initial fetch
    fetchData();
    // polling
    const id = fetchUrl ? setInterval(fetchData, pollInterval) : null;
    return () => {
      mounted.current = false;
      if (id) clearInterval(id);
    };
  }, [fetchUrl, pollInterval]);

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
