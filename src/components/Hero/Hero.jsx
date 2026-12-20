import React from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../PrimaryButton/PrimaryButton';
import './Hero.css';

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <h1 className="hero-heading">
        Магазин тактичної, мисливської та спортивної зброї
      </h1>
      <p className="hero-subtext">
        Сертифіковані моделі пістолетів, карабінів і рушниць від провідних виробників: Glock, Zbroyar, Remington, Mossberg, Benelli, SIG Sauer. Професійні консультації та повний сервісний супровід.
      </p>
      <div className="hero-actions">
        <PrimaryButton variant="primary" onClick={() => navigate('/catalog')}>
          Перейти до каталогу
        </PrimaryButton>
        <PrimaryButton
          variant="secondary"
          onClick={() => {
            const el = document.getElementById('featured-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Огляд моделей
        </PrimaryButton>
      </div>
    </section>
  );
}

export default Hero;
