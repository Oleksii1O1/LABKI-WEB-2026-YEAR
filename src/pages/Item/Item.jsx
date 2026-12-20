import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import Loader from '../../components/Loader/Loader';
import productsApi from '../../api/productsApi';
import { addToCart } from '../../redux/actions';
import './Item.css';

const AMMO_PRICE_BY_CALIBER = {
  '9x19 mm': 950,
  '9x18 mm': 1350,
  '12/76': 2500,
  '.223 Remington / 5.56x45': 2000,
  '.308 Winchester': 4000
};

function Item() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [quantity, setQuantity] = useState(1);
  const [selectedVariantId, setSelectedVariantId] = useState('base');
  const [addedNotice, setAddedNotice] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    productsApi
      .getProductById(id)
      .then((data) => {
        if (isMounted) {
          setProduct(data);
          setSelectedVariantId(data?.variants?.[0]?.id || 'base');
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Error fetching product by id from API:', err);
        if (isMounted) {
          setError(err.response?.status === 404 ? 'not_found' : 'server_error');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="item-page" style={{ minHeight: '400px', display: 'flex', alignItems: 'center' }}>
        <Loader message={`Завантаження інформації про товар #${id} через REST API...`} />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="item-page-not-found">
        <h1 className="not-found-title">Товар не знайдено</h1>
        <p className="not-found-text">
          Товар з ідентифікатором <strong>#{id}</strong> відсутній у базі даних REST API або сервер недоступний.
        </p>
        <PrimaryButton variant="primary" onClick={() => navigate('/catalog')}>
          Повернутися до каталогу
        </PrimaryButton>
      </div>
    );
  }

  const {
    name,
    category,
    caliber,
    country,
    price,
    inStock,
    capacity,
    weight,
    barrelLength,
    warranty,
    description,
    features = [],
    variants: productVariants = []
  } = product;

  const variants = productVariants.length
    ? productVariants
    : [
        { id: 'base', label: 'Базова комплектація', priceDelta: 0 },
        {
          id: 'ammo',
          label: 'З боєприпасами (50 шт.)',
          priceDelta: AMMO_PRICE_BY_CALIBER[caliber] ?? 1500
        },
        { id: 'case', label: 'З чохлом', priceDelta: 1200 }
      ];

  const selectedVariant =
    variants.find((variant) => variant.id === selectedVariantId) || variants[0];

  const unitPrice = price + (selectedVariant?.priceDelta || 0);

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    if (!inStock) return;
    dispatch(addToCart(product, quantity, selectedVariant));
    setAddedNotice(true);
    setTimeout(() => {
      setAddedNotice(false);
    }, 3000);
  };

  const totalPrice = unitPrice * quantity;

  return (
    <div className="item-page">
      <nav className="breadcrumbs" aria-label="Хлібні крихти">
        <Link to="/">Головна</Link>
        <span className="breadcrumb-separator">/</span>
        <Link to="/catalog">Каталог</Link>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-current">{name}</span>
      </nav>

      <div className="item-main-grid">
        <div className="item-visual-card">
          <div className="item-silhouette-box">
            <span className="item-silhouette-label">{category}</span>
            <span className="item-silhouette-caliber">{caliber}</span>
          </div>

          <div className="item-security-note">
            <span className="note-badge">Сертифіковано</span>
            <div>
              <strong>Офіційний виріб</strong>
              <p>Номерний облік в ЄРЗ. Продаж за наявності дозволу МВС.</p>
            </div>
          </div>
        </div>

        <div className="item-details">
          <div className="item-header">
            <div className="item-tags">
              <span className="item-tag item-tag--category">{category}</span>
              <span className="item-tag item-tag--country">{country}</span>
            </div>
            <span
              className={`stock-status ${
                inStock ? 'stock-status--available' : 'stock-status--unavailable'
              }`}
            >
              {inStock ? 'В наявності' : 'Очікується'}
            </span>
          </div>

          <h1 className="item-title">{name}</h1>

          <div className="item-price-box">
            <div className="price-main">
              <span className="price-num">{unitPrice.toLocaleString('uk-UA')}</span>
              <span className="price-currency">грн / шт</span>
            </div>
            {quantity > 1 && (
              <span className="total-price-hint">
                Всього: <strong>{totalPrice.toLocaleString('uk-UA')} грн</strong> ({quantity} шт.)
              </span>
            )}
          </div>

          <div className="item-actions-panel">
            <div className="variant-control">
              <span className="quantity-label">Комплектація:</span>
              <div className="variant-options" role="radiogroup" aria-label="Вибір комплектації">
                {variants.map((variant) => {
                  const isActive = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      className={`variant-btn ${isActive ? 'variant-btn--active' : ''}`}
                      onClick={() => setSelectedVariantId(variant.id)}
                      aria-pressed={isActive}
                    >
                      <span>{variant.label}</span>
                      {variant.priceDelta > 0 && (
                        <span className="variant-delta">
                          +{variant.priceDelta.toLocaleString('uk-UA')} грн
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="quantity-control">
              <span className="quantity-label">Кількість:</span>
              <div className="quantity-buttons">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={handleDecrement}
                  disabled={quantity <= 1}
                  aria-label="Зменшити кількість"
                >
                  -
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={handleIncrement}
                  aria-label="Збільшити кількість"
                >
                  +
                </button>
              </div>
            </div>

            <div className="action-buttons-row">
              <PrimaryButton
                variant={inStock ? 'primary' : 'secondary'}
                disabled={!inStock}
                onClick={handleAddToCart}
                className="cart-action-btn"
              >
                {inStock ? 'Додати у кошик' : 'Повідомити про наявність'}
              </PrimaryButton>

              <PrimaryButton
                variant="outline"
                onClick={() => navigate('/catalog')}
              >
                До каталогу
              </PrimaryButton>

              <PrimaryButton
                variant="secondary"
                onClick={() => navigate('/cart')}
              >
                Перейти в кошик
              </PrimaryButton>
            </div>

            {addedNotice && (
              <div className="add-notice">
                {name} ({selectedVariant.label}, {quantity} шт.) успішно додано до вашого кошика!
              </div>
            )}
          </div>

          <div className="specs-section">
            <h2 className="section-subheading">Технічні характеристики</h2>
            <div className="specs-table">
              <div className="spec-row">
                <span className="spec-name">Калібр:</span>
                <span className="spec-val">{caliber}</span>
              </div>
              <div className="spec-row">
                <span className="spec-name">Країна виробник:</span>
                <span className="spec-val">{country}</span>
              </div>
              <div className="spec-row">
                <span className="spec-name">Категорія зброї:</span>
                <span className="spec-val">{category}</span>
              </div>
              {capacity && (
                <div className="spec-row">
                  <span className="spec-name">Місткість магазину:</span>
                  <span className="spec-val">{capacity}</span>
                </div>
              )}
              {weight && (
                <div className="spec-row">
                  <span className="spec-name">Загальна вага:</span>
                  <span className="spec-val">{weight}</span>
                </div>
              )}
              {barrelLength && (
                <div className="spec-row">
                  <span className="spec-name">Довжина ствола:</span>
                  <span className="spec-val">{barrelLength}</span>
                </div>
              )}
              {warranty && (
                <div className="spec-row">
                  <span className="spec-name">Гарантія:</span>
                  <span className="spec-val">{warranty}</span>
                </div>
              )}
            </div>
          </div>

          <div className="item-desc-section">
            <h2 className="section-subheading">Опис моделі</h2>
            <p className="item-description-text">{description}</p>
          </div>

          {features.length > 0 && (
            <div className="features-list-section">
              <h2 className="section-subheading">Конструктивні особливості</h2>
              <ul className="item-features-list">
                {features.map((feature, idx) => (
                  <li key={idx} className="item-feature-bullet">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Item;
