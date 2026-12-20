import React from 'react';
import PrimaryButton from '../PrimaryButton/PrimaryButton';
import './ProductCard.css';

function ProductCard({ product }) {
  const { name, category, caliber, country, price, inStock, description } = product;

  return (
    <div className="product-card">
      <div className="product-card-top">
        <div className="product-tags">
          <span className="product-tag product-tag--category">{category}</span>
          <span className="product-tag product-tag--country">{country}</span>
        </div>
        <span
          className={`stock-status ${
            inStock ? 'stock-status--available' : 'stock-status--unavailable'
          }`}
        >
          {inStock ? 'В наявності' : 'Очікується'}
        </span>
      </div>

      <div className="product-card-body">
        <h3 className="product-card-title">{name}</h3>
        <p className="product-card-caliber">Калібр: <strong>{caliber}</strong></p>
        <p className="product-card-desc">{description}</p>
      </div>

      <div className="product-card-footer">
        <div className="product-price-box">
          <span className="product-price-label">Ціна</span>
          <span className="product-price-value">
            {price.toLocaleString('uk-UA')} <small>грн</small>
          </span>
        </div>
        <div className="product-card-actions">
          <PrimaryButton
            variant="outline"
            
            className="product-card-btn"
          >
            Детальніше
          </PrimaryButton>
          <PrimaryButton
            variant="primary"
            disabled={!inStock}
            
            className="product-card-btn"
          >
            У кошик
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
