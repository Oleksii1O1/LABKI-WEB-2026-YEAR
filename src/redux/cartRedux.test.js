import store, { CART_STORAGE_KEY, createAppStore } from './store';
import {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  updateCartQuantity,
  clearCart
} from './actions';
import cartReducer, { initialState } from './reducers';

describe('Lab 10 Redux cartReducer & store', () => {
  const sampleProduct = {
    id: 1,
    name: 'Карабін Форт-221',
    category: 'Карабіни',
    caliber: '5.56x45 мм',
    country: 'Україна',
    price: 54000,
    inStock: true
  };

  beforeEach(() => {
    localStorage.clear();
    store.dispatch(clearCart());
  });

  test('returns initial state', () => {
    expect(cartReducer(undefined, { type: '@@INIT' })).toEqual(initialState);
    expect(store.getState().cart.items).toEqual([]);
  });

  test('adds product and increments quantity on repeat add', () => {
    store.dispatch(addToCart(sampleProduct, 2));
    expect(store.getState().cart.items).toHaveLength(1);
    expect(store.getState().cart.items[0].quantity).toBe(2);

    store.dispatch(addToCart(sampleProduct, 1));
    expect(store.getState().cart.items[0].quantity).toBe(3);
  });

  test('increases and decreases quantity, removing when zero', () => {
    store.dispatch(addToCart(sampleProduct, 1));
    store.dispatch(increaseQuantity(sampleProduct.id));
    expect(store.getState().cart.items[0].quantity).toBe(2);

    store.dispatch(decreaseQuantity(sampleProduct.id));
    expect(store.getState().cart.items[0].quantity).toBe(1);

    store.dispatch(decreaseQuantity(sampleProduct.id));
    expect(store.getState().cart.items).toHaveLength(0);
  });

  test('updates quantity and removes product directly', () => {
    store.dispatch(addToCart(sampleProduct, 1));
    store.dispatch(updateCartQuantity(sampleProduct.id, 5));
    expect(store.getState().cart.items[0].quantity).toBe(5);

    store.dispatch(removeFromCart(sampleProduct.id));
    expect(store.getState().cart.items).toHaveLength(0);
  });

  test('persists cart items in localStorage and restores them in a new store instance', () => {
    store.dispatch(addToCart(sampleProduct, 2));

    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    expect(saved.items).toHaveLength(1);
    expect(saved.items[0].id).toBe(sampleProduct.id);
    expect(saved.items[0].quantity).toBe(2);

    const reloadedStore = createAppStore();
    expect(reloadedStore.getState().cart.items).toHaveLength(1);
    expect(reloadedStore.getState().cart.items[0].quantity).toBe(2);
  });

  test('handles corrupted localStorage data gracefully', () => {
    localStorage.setItem(CART_STORAGE_KEY, '{invalid-json');
    const reloadedStore = createAppStore();
    expect(reloadedStore.getState().cart.items).toEqual([]);
  });

  test('keeps different variants of the same product separate in cart', () => {
    const ammoVariant = { id: 'ammo', label: 'З боєприпасами (50 шт.)', priceDelta: 1500 };
    const caseVariant = { id: 'case', label: 'З чохлом', priceDelta: 1200 };

    store.dispatch(addToCart(sampleProduct, 1, ammoVariant));
    store.dispatch(addToCart(sampleProduct, 2, caseVariant));

    const items = store.getState().cart.items;
    expect(items).toHaveLength(2);
    expect(items[0].price).toBe(55500);
    expect(items[0].variantLabel).toBe('З боєприпасами (50 шт.)');
    expect(items[1].price).toBe(55200);
    expect(items[1].quantity).toBe(2);

    store.dispatch(increaseQuantity(items[0].cartItemKey));
    expect(store.getState().cart.items[0].quantity).toBe(2);
    expect(store.getState().cart.items[1].quantity).toBe(2);

    store.dispatch(removeFromCart(items[0].cartItemKey));
    expect(store.getState().cart.items).toHaveLength(1);
    expect(store.getState().cart.items[0].variantId).toBe('case');
  });
});
