import React from 'react';
import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contacts">
      <div className="footer-content">
        <div className="footer-info">
          <p className="footer-title">ArsenalUA - Спеціалізований магазин зброї</p>
          <p className="footer-text">м. Львів, вул. Січових Стрільців, 23</p>
          <p className="footer-text">Телефон: +38 (067) 123-45-67 | Email: info@arsenal.ua</p>
        </div>
        <div className="footer-copy">
          <p> ArsenalUA</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
