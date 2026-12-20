import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import PrimaryButton from '../PrimaryButton/PrimaryButton';
import { addToCart } from '../../redux/actions';
import './ProductCard.css';

function ProductCard({ product }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [justAdded, setJustAdded] = useState(false);

  const { id, name, category, caliber, country, price, inStock, description } = product;

  const handleViewMore = () => {
    navigate(`/catalog/${id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!inStock) return;
    const defaultVariant = product.variants?.[0] || {
      id: 'base',
      label: 'Базова комплектація',
      priceDelta: 0
    };
    dispatch(addToCart(product, 1, defaultVariant));
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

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
            onClick={handleViewMore}
            className="product-card-btn"
          >
            Детальніше
          </PrimaryButton>
          <PrimaryButton
            variant={justAdded ? 'secondary' : 'primary'}
            disabled={!inStock}
            onClick={handleAddToCart}
            className="product-card-btn"
          >
            {justAdded ? 'Додано' : 'У кошик'}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
