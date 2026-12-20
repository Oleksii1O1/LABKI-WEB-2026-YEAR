import React from 'react';
import './Features.css';

function Features() {
  const featuresList = [
    {
      title: 'Офіційна ліцензія',
      text: 'Всі одиниці зброї мають паспорт, сертифікат відповідності та продаються суворо згідно чинного законодавства України.'
    },
    {
      title: 'Власний тир та пристрілка',
      text: 'Можливість індивідуального тестування перед покупкою та професійна пристрілка оптичних і коліматорних прицілів.'
    },
    {
      title: 'Гарантійне обслуговування',
      text: 'Авторизований сервісний центр: тюнінг зброї, заміна комплектуючих, встановлення планок M-LOK / Picatinny та чистка.'
    },
    {
      title: 'Швидке спецзамовлення',
      text: 'Доставка рідкісних модифікацій та аксесуарів напряму зі складів офіційних європейських та американських дистриб\'юторів.'
    }
  ];

  return (
    <section className="features-section" id="about-sec">
      <h2 className="features-heading">Чому обирають ArsenalUA</h2>
      <div className="features-grid">
        {featuresList.map((item, index) => (
          <div key={index} className="feature-card">
            <h3 className="feature-title">{item.title}</h3>
            <p className="feature-text">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
