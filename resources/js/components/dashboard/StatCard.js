import React from 'react';

const icons = {
  students: '👨‍🎓',
  faculty: '👩‍🏫',
  courses: '📚',
  departments: '🏢',
};

const StatCard = ({ icon, label, value }) => (
  <div className="stat-card">
    <div className="stat-icon">{icons[icon]}</div>
    <div className="stat-label">{label}</div>
    <div className="stat-value">{value}</div>
  </div>
);

export default StatCard;
