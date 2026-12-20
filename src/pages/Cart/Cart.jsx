import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import { useProducts } from '../../context/ProductsContext';
import './Cart.css';

function Cart() {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    totalCartItems,
    totalCartPrice
  } = useProducts();

  const navigate = useNavigate();
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const handleCheckout = () => {
    setOrderSubmitted(true);
    clearCart();
  };

  if (orderSubmitted) {
    return (
      <div className="cart-page">
        <div className="cart-order-success">
          <h1 className="cart-title">Замовлення успішно оформлено!</h1>
          <p className="cart-empty-text">
            Дякуємо за ваше замовлення. Менеджер магазину ArsenalUA зв'яжеться з вами найближчим часом для підтвердження та перевірки наявності дозволу.
          </p>
          <PrimaryButton variant="primary" onClick={() => navigate('/catalog')}>
            Повернутися до каталогу
          </PrimaryButton>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty-box">
          <h1 className="cart-title">Ваш кошик порожній</h1>
          <p className="cart-empty-text">
            Ви ще не додали жодного товару до кошика. Перейдіть до каталогу для вибору моделей.
          </p>
          <PrimaryButton variant="primary" onClick={() => navigate('/catalog')}>
            Перейти до каталогу
          </PrimaryButton>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1 className="cart-title">Кошик покупця</h1>
        <p className="cart-subtitle">
          У вашому кошику <strong>{totalCartItems}</strong> товар(ів)
        </p>
      </div>

      <div className="cart-layout">
        <div className="cart-items-list">
          {cart.map((item) => {
            const itemTotal = item.price * item.quantity;

            return (
              <div key={item.id} className="cart-item-row">
                <div className="cart-item-info">
                  <Link to={`/catalog/${item.id}`} className="cart-item-name">
                    {item.name}
                  </Link>
                  <span className="cart-item-meta">
                    {item.category} | {item.caliber} | {item.country}
                  </span>
                  <span className="cart-item-price-each">
                    {item.price.toLocaleString('uk-UA')} грн / шт
                  </span>
                </div>

                <div className="cart-item-controls">
                  <div className="cart-qty-group">
                    <button
                      type="button"
                      className="cart-qty-btn"
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="cart-qty-display">{item.quantity}</span>
                    <button
                      type="button"
                      className="cart-qty-btn"
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <div className="cart-item-total">
                    {itemTotal.toLocaleString('uk-UA')} грн
                  </div>

                  <button
                    type="button"
                    className="cart-item-remove"
                    onClick={() => removeFromCart(item.id)}
                    title="Видалити з кошика"
                  >
                    Видалити
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="cart-summary-card">
          <h2 className="summary-title">Підсумок замовлення</h2>

          <div className="summary-row">
            <span>Кількість позицій:</span>
            <strong>{cart.length}</strong>
          </div>

          <div className="summary-row">
            <span>Загальна кількість:</span>
            <strong>{totalCartItems} шт.</strong>
          </div>

          <div className="summary-row summary-row--total">
            <span>До сплати:</span>
            <span className="summary-total-price">
              {totalCartPrice.toLocaleString('uk-UA')} грн
            </span>
          </div>

          <div className="summary-actions">
            <PrimaryButton
              variant="primary"
              onClick={handleCheckout}
              className="checkout-btn"
            >
              Оформити замовлення
            </PrimaryButton>

            <PrimaryButton
              variant="outline"
              onClick={() => navigate('/catalog')}
            >
              Продовжити покупки
            </PrimaryButton>

            <button
              type="button"
              className="cart-clear-link"
              onClick={clearCart}
            >
              Очистити кошик
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
