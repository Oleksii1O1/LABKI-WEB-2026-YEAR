import React from 'react';
import Button from '../Button/Button';
import './Hero.css';


function Hero() {

  const handleScrollToProducts = () => {
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="home">
      <h1 className="hero-heading">Магазин мисливської та спортивної зброї</h1>
      <p className="hero-subtext">
        Офіційний дистриб'ютор цивільної вогнепальної зброї в Україні.
        Сертифіковані моделі пістолетів, карабінів і рушниць для спорту та самозахисту.
      </p>
      <div className="hero-actions">
        <Button variant="primary" onClick={handleScrollToProducts}>
          Дивитися товари
        </Button>
      </div>
    </section>
  );
}

export default Hero;
