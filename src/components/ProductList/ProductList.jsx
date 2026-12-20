import React from 'react';
import ProductCard from '../ProductCard/ProductCard';
import './ProductList.css';

function ProductList({ products }) {
  if (!products || products.length === 0) {
    return (
      <div className="product-list-empty">
        <p className="product-list-empty-title">Товарів не знайдено</p>
        <p className="product-list-empty-text">Спробуйте змінити фільтри або параметри пошуку.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
