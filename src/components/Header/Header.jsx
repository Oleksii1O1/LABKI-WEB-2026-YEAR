import React from 'react';
import Navigation from '../Navigation/Navigation';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <span className="brand-name">ArsenalUA</span>
        </div>
        <Navigation />
        <div className="cart-status">
          <span>Кошик</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
