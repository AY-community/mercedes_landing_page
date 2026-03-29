import React from 'react';

const MercedesStar: React.FC = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="mercedes-star-svg">
    <circle cx="50" cy="50" r="47" stroke="white" strokeWidth="2.5" fill="none"/>
    <path d="M50 3 L50 50 L90.6 75.5" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M50 3 L50 50 L9.4 75.5" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M90.6 75.5 L9.4 75.5" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="50" cy="50" r="5" fill="white"/>
  </svg>
);

export default MercedesStar;
