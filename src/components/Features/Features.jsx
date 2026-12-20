import React from 'react';
import './Features.css';

/**
 * Блок інформації про магазин та умови обслуговування.
 * Подано у вигляді простого текстового списку без карток чи рамок.
 */
function Features() {
  return (
    <section className="features" id="about">
      <h2 className="section-title">Переваги магазину</h2>
      <div className="features-list">
        <div className="feature-row">
          <strong>Офіційна ліцензія:</strong> Всі товари сертифіковані та продаються згідно з вимогами МВС України.
        </div>
        <div className="feature-row">
          <strong>Гарантія:</strong> Надаємо офіційне сервісне обслуговування від заводів-виробників.
        </div>
        <div className="feature-row">
          <strong>Доставка та видача:</strong> Отримання через мережу спеціалізованих збройових пунктів.
        </div>
        <div className="feature-row">
          <strong>Консультація:</strong> Допомога у виборі калібру та оформленні відповідних дозволів.
        </div>
      </div>
    </section>
  );
}

export default Features;
