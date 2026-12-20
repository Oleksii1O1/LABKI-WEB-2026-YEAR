import React from 'react';
import './Navigation.css';


function Navigation() {
  return (
    <nav className="site-nav">
      <ul className="nav-menu">
        <li><a href="#home">Головна</a></li>
        <li><a href="#about">Про магазин</a></li>
        <li><a href="#products">Товари</a></li>
        <li><a href="#contacts">Контакти</a></li>
      </ul>
    </nav>
  );
}

export default Navigation;
