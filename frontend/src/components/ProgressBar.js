import React from 'react';

const ProgressBar = ({ spent, limit }) => {
  const percentage = limit > 0 ? (spent / limit) * 100 : 0;
  let color = '#27ae60'; // vert
  if (percentage >= 70 && percentage < 100) color = '#f39c12'; // orange
  if (percentage >= 100) color = '#e74c3c'; // rouge

  return (
    <div className="progress-bar-container">
      <div
        className="progress-bar-fill"
        style={{ width: `${Math.min(percentage, 100)}%`, backgroundColor: color }}
      />
      <span className="progress-percentage">{percentage.toFixed(0)}%</span>
    </div>
  );
};

export default ProgressBar;