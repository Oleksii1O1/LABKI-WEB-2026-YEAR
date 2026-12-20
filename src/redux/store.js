import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './reducers';

export const CART_STORAGE_KEY = 'arsenalua_cart';

export function loadCartState() {
  try {
    const serialized = localStorage.getItem(CART_STORAGE_KEY);
    if (!serialized) return undefined;
    const parsed = JSON.parse(serialized);
    if (!parsed || !Array.isArray(parsed.items)) return undefined;
    return { items: parsed.items };
  } catch (err) {
    return undefined;
  }
}

export function saveCartState(cartState) {
  try {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify({ items: cartState?.items || [] })
    );
  } catch (err) {
  }
}

export function createAppStore() {
  const preloadedCart = loadCartState();
  const appStore = configureStore({
    reducer: {
      cart: cartReducer
    },
    ...(preloadedCart ? { preloadedState: { cart: preloadedCart } } : {})
  });

  appStore.subscribe(() => {
    saveCartState(appStore.getState().cart);
  });

  return appStore;
}

const store = createAppStore();

export default store;
