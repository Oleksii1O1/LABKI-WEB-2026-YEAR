import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} from '../../redux/actions';
import './Cart.css';

function Cart() {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const navigate = useNavigate();
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const handleCheckout = () => {
    setOrderSubmitted(true);
    dispatch(clearCart());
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
            const itemKey = item.cartItemKey || item.id;
            const itemTotal = item.price * item.quantity;

            return (
              <div key={itemKey} className="cart-item-row">
                <div className="cart-item-info">
                  <Link to={`/catalog/${item.id}`} className="cart-item-name">
                    {item.name}
                  </Link>
                  {item.variantLabel && (
                    <span className="cart-item-variant">
                      Комплектація: {item.variantLabel}
                    </span>
                  )}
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
                      onClick={() => dispatch(decreaseQuantity(itemKey))}
                    >
                      -
                    </button>
                    <span className="cart-qty-display">{item.quantity}</span>
                    <button
                      type="button"
                      className="cart-qty-btn"
                      onClick={() => dispatch(increaseQuantity(itemKey))}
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
                    onClick={() => dispatch(removeFromCart(itemKey))}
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
              onClick={() => dispatch(clearCart())}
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
