import React from 'react';

const FloatingButton = ({ onClick }) => {
  return (
    <button className="floating-btn" onClick={onClick}>
      <i className="fas fa-plus"></i>
    </button>
  );
};

export default FloatingButton;