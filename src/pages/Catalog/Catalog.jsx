import React, { useState, useMemo } from 'react';
import ProductList from '../../components/ProductList/ProductList';
import Select from '../../components/Select/Select';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import { useProducts } from '../../context/ProductsContext';
import './Catalog.css';

function Catalog() {
  const { products } = useProducts();

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [countryFilter, setCountryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const categoryOptions = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return [
      { value: 'all', label: 'Всі категорії' },
      ...unique.map((cat) => ({ value: cat, label: cat }))
    ];
  }, [products]);

  const countryOptions = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.country)));
    return [
      { value: 'all', label: 'Всі країни' },
      ...unique.map((country) => ({ value: country, label: country }))
    ];
  }, [products]);

  const stockOptions = [
    { value: 'all', label: 'Всі' },
    { value: 'in_stock', label: 'В наявності' },
    { value: 'out_of_stock', label: 'Очікується' }
  ];

  const sortOptions = [
    { value: 'default', label: 'За замовчуванням' },
    { value: 'price_asc', label: 'Ціна: від дешевих' },
    { value: 'price_desc', label: 'Ціна: від дорогих' },
    { value: 'name_asc', label: 'Назва: А - Я' }
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((item) => {
        const query = searchTerm.trim().toLowerCase();
        const matchesSearch =
          !query ||
          item.name.toLowerCase().includes(query) ||
          item.caliber.toLowerCase().includes(query) ||
          item.country.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query);

        const matchesCategory =
          categoryFilter === 'all' || item.category === categoryFilter;

        const matchesCountry =
          countryFilter === 'all' || item.country === countryFilter;

        const matchesStock =
          stockFilter === 'all' ||
          (stockFilter === 'in_stock' && item.inStock) ||
          (stockFilter === 'out_of_stock' && !item.inStock);

        return matchesSearch && matchesCategory && matchesCountry && matchesStock;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'price_desc') return b.price - a.price;
        if (sortBy === 'name_asc') return a.name.localeCompare(b.name);
        return 0;
      });
  }, [products, searchTerm, categoryFilter, countryFilter, stockFilter, sortBy]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setCategoryFilter('all');
    setCountryFilter('all');
    setStockFilter('all');
    setSortBy('default');
  };

  const hasActiveFilters =
    searchTerm !== '' ||
    categoryFilter !== 'all' ||
    countryFilter !== 'all' ||
    stockFilter !== 'all' ||
    sortBy !== 'default';

  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <div>
          <h1 className="catalog-title">Каталог зброї</h1>
          <p className="catalog-subtitle">
            Оберіть необхідну категорію, країну виробника та застосуйте фільтри або швидкий пошук
          </p>
        </div>
      </div>

      <div className="catalog-controls">
        <div className="search-box">
          <label htmlFor="catalog-search" className="search-label">
            Пошук за назвою або характеристиками
          </label>
          <div className="search-input-wrapper">
            <input
              id="catalog-search"
              type="text"
              className="search-input"
              placeholder="Введіть назву моделі, калібр, країну..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchTerm('')}
                title="Очистити пошук"
              >
                x
              </button>
            )}
          </div>
        </div>

        <div className="filters-row">
          <Select
            id="filter-category"
            label="Категорія:"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            options={categoryOptions}
          />

          <Select
            id="filter-country"
            label="Країна:"
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            options={countryOptions}
          />

          <Select
            id="filter-stock"
            label="Наявність:"
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            options={stockOptions}
          />

          <Select
            id="sort-select"
            label="Сортування:"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            options={sortOptions}
          />
        </div>

        <div className="catalog-status-bar">
          <span className="results-count">
            Знайдено моделей: <strong>{filteredProducts.length}</strong> з {products.length}
          </span>
          {hasActiveFilters && (
            <PrimaryButton
              variant="outline"
              onClick={handleResetFilters}
              className="reset-btn"
            >
              Скинути фільтри
            </PrimaryButton>
          )}
        </div>
      </div>

      <ProductList products={filteredProducts} />
    </div>
  );
}

export default Catalog;
