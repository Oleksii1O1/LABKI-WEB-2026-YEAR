import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-col footer-col--brand">
          <div className="footer-brand-title">ArsenalUA</div>
          <p className="footer-description">
            Спеціалізований інтернет-магазин цивільної, спортивної та мисливської зброї.
            Офіційний імпортер провідних світових брендів в Україні.
          </p>
          <p className="footer-licence">Ліцензія МВС України № 592817.</p>
        </div>

        <div className="footer-col">
          <div className="footer-heading">Навігація</div>
          <ul className="footer-links">
            <li><Link to="/">Головна сторінка</Link></li>
            <li><Link to="/catalog">Каталог товарів</Link></li>
            <li><Link to="/cart">Кошик замовлень</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <div className="footer-heading">Контакти</div>
          <p className="footer-info-item">м. Львів, вул. Січових Стрільців, 23</p>
          <p className="footer-info-item">Телефон: +38 (067) 123-45-67</p>
          <p className="footer-info-item">Email: sales@arsenal-ua.com</p>
          <p className="footer-info-item">Графік: Пн-Сб 10:00 - 19:00</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">
          &copy; {currentYear} ArsenalUA. Всі права захищено.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
