import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from '../../components/Hero/Hero';
import Features from '../../components/Features/Features';
import ProductList from '../../components/ProductList/ProductList';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import Loader from '../../components/Loader/Loader';
import productsApi from '../../api/productsApi';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    productsApi
      .getProducts()
      .then((data) => {
        if (isMounted) {
          setProducts(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.warn('Home page API fetch warning:', err.message);
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const displayedProducts = showMore ? products.slice(0, 6) : products.slice(0, 3);

  return (
    <div className="home-page">
      <Hero />
      <Features />

      <section className="featured-section" id="featured-section">
        <div className="featured-header">
          <div>
            <h2 className="featured-title">Популярні моделі</h2>
            <p className="featured-subtitle">
              Найбільш запитувані зразки зброї за оцінками покупців та інструкторів стрілецьких клубів 
            </p>
          </div>
          <PrimaryButton
            variant="outline"
            onClick={() => navigate('/catalog')}
            className="view-all-btn"
          >
            Весь каталог
          </PrimaryButton>
        </div>

        {loading ? (
          <Loader message="Отримання популярних моделей з REST API..." />
        ) : (
          <ProductList products={displayedProducts} />
        )}

        <div className="home-view-more-box">
          <PrimaryButton
            variant="secondary"
            onClick={() => setShowMore((prev) => !prev)}
            className="home-toggle-btn"
          >
            {showMore ? 'Згорнути додаткову інформацію' : 'Показати більше елементів та інформації'}
          </PrimaryButton>
        </div>

        {showMore && (
          <div className="home-expanded-content">
            <div className="expanded-card">
              <h3 className="expanded-title">Законодавча база: Як отримати дозвіл на зброю в Україні</h3>
              <p className="expanded-text">
                Згідно з Наказом МВС України № 622, право на придбання гладкоствольної мисливської зброї надається громадянам з 21 року, а мисливської нарізної зброї (карабінів) — з 25 років.
              </p>
              <div className="law-steps">
                <div className="law-step">
                  <span className="law-step-num">1</span>
                  <div>
                    <strong>Медична довідка:</strong> форма 127/о (огляд терапевта, психіатра, нарколога).
                  </div>
                </div>
                <div className="law-step">
                  <span className="law-step-num">2</span>
                  <div>
                    <strong>Навчання:</strong> довідка про проходження курсів вивчення матеріальної частини зброї та правил поводження.
                  </div>
                </div>
                <div className="law-step">
                  <span className="law-step-num">3</span>
                  <div>
                    <strong>Сейф:</strong> обов’язкова наявність металевого сейфа за місцем постійного проживання.
                  </div>
                </div>
                <div className="law-step">
                  <span className="law-step-num">4</span>
                  <div>
                    <strong>Єдине вікно МВС:</strong> подача електронної заяви через Єдиний реєстр зброї (ЄРЗ).
                  </div>
                </div>
              </div>
            </div>

            <div className="expanded-card expanded-card--accent">
              <h3 className="expanded-title">Тестовий відстріл у нашому тирі</h3>
              <p className="expanded-text">
                Для всіх зареєстрованих клієнтів магазину ArsenalUA діє послуга передпродажного відстрілу вибраної моделі у стрілецькому комплексі. Професійний інструктор допоможе відрегулювати прицільні засоби та перевірити роботу автоматики.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
