import React from 'react';

const MonthSelector = ({ selectedMonth, onMonthChange }) => {
  const handlePrevMonth = () => {
    const date = new Date(selectedMonth + '-01');
    date.setMonth(date.getMonth() - 1);
    onMonthChange(date.toISOString().slice(0, 7));
  };
  const handleNextMonth = () => {
    const date = new Date(selectedMonth + '-01');
    date.setMonth(date.getMonth() + 1);
    onMonthChange(date.toISOString().slice(0, 7));
  };

  return (
    <div className="month-selector">
      <button onClick={handlePrevMonth}><i className="fas fa-chevron-left"></i></button>
      <input
        type="month"
        value={selectedMonth}
        onChange={(e) => onMonthChange(e.target.value)}
      />
      <button onClick={handleNextMonth}><i className="fas fa-chevron-right"></i></button>
    </div>
  );
};

export default MonthSelector;