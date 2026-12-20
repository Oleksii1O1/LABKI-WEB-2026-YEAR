import React, { useState, useEffect, useMemo, useCallback } from 'react';
import ProductList from '../../components/ProductList/ProductList';
import Select from '../../components/Select/Select';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import Loader from '../../components/Loader/Loader';
import productsApi from '../../api/productsApi';
import './Catalog.css';

function Catalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [categoryFilter, setCategoryFilter] = useState('all');
  const [countryFilter, setCountryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const [searchTerm, setSearchTerm] = useState('');

  const [categories, setCategories] = useState([]);
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    let isMounted = true;
    Promise.all([productsApi.getCategories(), productsApi.getCountries()])
      .then(([cats, cntrs]) => {
        if (isMounted) {
          setCategories(cats);
          setCountries(cntrs);
        }
      })
      .catch((err) => {
        console.warn('Could not fetch filter options from API:', err.message);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const fetchProductsFromApi = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await productsApi.getProducts({
        category: categoryFilter,
        country: countryFilter,
        stock: stockFilter,
        sortBy: sortBy
      });
      setProducts(data);
    } catch (err) {
      console.error('API Error fetching products:', err);
      setError(
        'Не вдалося завантажити товари з REST API сервера. Перевірте, чи запущено бекенд (npm run server).'
      );
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, countryFilter, stockFilter, sortBy]);

  useEffect(() => {
    fetchProductsFromApi();
  }, [fetchProductsFromApi]);

  const displayedProducts = useMemo(() => {
    if (!searchTerm.trim()) {
      return products;
    }
    const query = searchTerm.trim().toLowerCase();
    return products.filter((item) => {
      return (
        item.name.toLowerCase().includes(query) ||
        item.caliber.toLowerCase().includes(query) ||
        item.country.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    });
  }, [products, searchTerm]);

  const categoryOptions = useMemo(() => {
    return [
      { value: 'all', label: 'Всі категорії' },
      ...categories.map((cat) => ({ value: cat, label: cat }))
    ];
  }, [categories]);

  const countryOptions = useMemo(() => {
    return [
      { value: 'all', label: 'Всі країни' },
      ...countries.map((c) => ({ value: c, label: c }))
    ];
  }, [countries]);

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
            Оберіть необхідну категорію, країну виробника та застосуйте фільтри або швидкий пошук.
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
                ×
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
            {loading ? (
              'Запит до REST API...'
            ) : (
              <>
                Знайдено моделей: <strong>{displayedProducts.length}</strong> з {products.length}
              </>
            )}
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

      {error && (
        <div className="catalog-error-box" style={{
          backgroundColor: '#3d1a1a',
          border: '1px solid #e74c3c',
          borderRadius: '8px',
          padding: '20px',
          margin: '24px 0',
          textAlign: 'center',
          color: '#ffcdd2'
        }}>
          <p style={{ margin: '0 0 12px 0', fontSize: '1.05rem', fontWeight: 600 }}>
            {error}
          </p>
          <PrimaryButton variant="primary" onClick={fetchProductsFromApi}>
            Повторити спробу
          </PrimaryButton>
        </div>
      )}

      {loading ? (
        <Loader message="Отримання товарів з REST API сервера (Axios GET)..." />
      ) : (
        !error && <ProductList products={displayedProducts} />
      )}
    </div>
  );
}

export default Catalog;
