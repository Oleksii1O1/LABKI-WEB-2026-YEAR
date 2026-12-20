import React from 'react';
import Button from '../Button/Button';
import './ProductCard.css';


function ProductCard({ product }) {
  const { name, category, caliber, country, price, inStock, description } = product;

  const handleViewProduct = () => {
    alert(
      `Товар: ${name}\n` +
      `Категорія: ${category}\n` +
      `Калібр: ${caliber}\n` +
      `Країна: ${country}\n` +
      `Ціна: ${price.toLocaleString('uk-UA')} грн\n` +
      `Статус: ${inStock ? 'В наявності' : 'Очікується поставка'}\n\n` +
      `Опис: ${description}`
    );
  };

  return (
    <div className="product-item">
      <div className="product-main-info">
        <div className="product-title-line">
          <span className="product-name">{name}</span>
          <span className="product-category">({category}, {country})</span>
        </div>
        <p className="product-specs">Калібр: {caliber}</p>
        <p className="product-description">{description}</p>
      </div>

      <div className="product-side-info">
        <span className="product-price">{price.toLocaleString('uk-UA')} грн</span>
        <span className={inStock ? 'status-available' : 'status-unavailable'}>
          {inStock ? 'В наявності' : 'Немає на складі'}
        </span>
        <Button variant="secondary" onClick={handleViewProduct}>
          Дивитися товар
        </Button>
      </div>
    </div>
  );
}

export default ProductCard;
