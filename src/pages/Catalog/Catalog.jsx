import React from 'react';
import ProductList from '../../components/ProductList/ProductList';
import Select from '../../components/Select/Select';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import products from '../../data/products';
import './Catalog.css';

const noop = () => {};

function Catalog() {
  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <h1 className="catalog-title">Каталог зброї</h1>
      </div>

      <div className="catalog-controls">
        <div className="filters-row">
          <Select
            id="filter-category"
            label="Категорія:"
            value="all"
            onChange={noop}
            options={[{ value: 'all', label: 'Всі категорії' }]}
          />
          <Select
            id="sort-select"
            label="Сортування:"
            value="default"
            onChange={noop}
            options={[{ value: 'default', label: 'За замовчуванням' }]}
          />
          <PrimaryButton variant="outline" onClick={noop}>
            Застосувати
          </PrimaryButton>
        </div>
      </div>

      <ProductList products={products} />
    </div>
  );
}

export default Catalog;
