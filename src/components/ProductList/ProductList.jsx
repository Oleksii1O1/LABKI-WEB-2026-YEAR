import React from 'react';
import ProductCard from '../ProductCard/ProductCard';
import './ProductList.css';


function ProductList({ products }) {
  return (
    <section className="product-list-section" id="products">
      <h2 className="section-title">Список товарів</h2>
      <div className="product-list-container">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
