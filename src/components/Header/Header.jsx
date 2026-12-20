import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navigation from '../Navigation/Navigation';
import './Header.css';

function Header() {
  const cartItems = useSelector((state) => state.cart.items);
  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="brand-link">
          <div className="brand-badge">
            <span className="brand-logo-mark">A</span>
            <span className="brand-name">ArsenalUA</span>
          </div>
          <span className="brand-tagline">Спеціалізована зброя</span>
        </Link>

        <Navigation />

        <Link to="/cart" className="cart-widget" title="Переглянути кошик">
          <svg
            className="cart-icon-svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <span className="cart-text">Кошик</span>
          <span className="cart-count">{totalCartItems}</span>
        </Link>
      </div>
    </header>
  );
}

export default Header;
