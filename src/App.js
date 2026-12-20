import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Features from './components/Features/Features';
import ProductList from './components/ProductList/ProductList';
import Footer from './components/Footer/Footer';
import productsData from './data/products';
import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <main className="app-main">
        <Hero />
        <Features />
        <ProductList products={productsData} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
