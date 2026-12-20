import React from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from '../../components/Hero/Hero';
import Features from '../../components/Features/Features';
import ProductList from '../../components/ProductList/ProductList';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import products from '../../data/products';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const displayedProducts = products.slice(0, 3);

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

        <ProductList products={displayedProducts} />
      </section>
    </div>
  );
}

export default Home;
