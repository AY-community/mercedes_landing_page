import React, { forwardRef } from 'react';
import MercedesStar from './MercedesStar';

const Header = forwardRef<HTMLElement>((props, ref) => {
  return (
    <header className="header" ref={ref}>
      {/* Left: Creator Button */}
      <div className="header-left">
        <button className="creator-btn">
          <span className="creator-dot"></span>
          <span>Crafted by Aziz</span>
        </button>
      </div>

      {/* Center: Glassmorphism Nav */}
      <nav className="glass-nav">
        <a href="#" className="nav-link">Models</a>
        <a href="#" className="nav-link">Performance</a>
        <a href="#" className="nav-link">Heritage</a>
        <a href="#" className="nav-link">Experience</a>
      </nav>

      {/* Right: Mercedes Logo */}
      <div className="header-right">
        <div className="logo-wrap">
          <MercedesStar />
          <span className="logo-label">Mercedes-Benz</span>
        </div>
      </div>
    </header>
  );
});

export default Header;
