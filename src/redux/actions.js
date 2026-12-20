export const ADD_TO_CART = 'cart/addToCart';
export const REMOVE_FROM_CART = 'cart/removeFromCart';
export const INCREASE_QUANTITY = 'cart/increaseQuantity';
export const DECREASE_QUANTITY = 'cart/decreaseQuantity';
export const UPDATE_CART_QUANTITY = 'cart/updateCartQuantity';
export const CLEAR_CART = 'cart/clearCart';

export const addToCart = (product, quantity = 1, variant = null) => ({
  type: ADD_TO_CART,
  payload: { product, quantity, variant }
});

export const removeFromCart = (productId) => ({
  type: REMOVE_FROM_CART,
  payload: productId
});

export const increaseQuantity = (productId) => ({
  type: INCREASE_QUANTITY,
  payload: productId
});

export const decreaseQuantity = (productId) => ({
  type: DECREASE_QUANTITY,
  payload: productId
});

export const updateCartQuantity = (productId, quantity) => ({
  type: UPDATE_CART_QUANTITY,
  payload: { productId, quantity }
});

export const clearCart = () => ({
  type: CLEAR_CART
});
