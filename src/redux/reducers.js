import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
  UPDATE_CART_QUANTITY,
  CLEAR_CART
} from './actions';

export const initialState = {
  items: []
};

function getCartItemKey(product, variant) {
  const baseId = String(product.id);
  const variantId = variant?.id || product.variantId;
  return variantId ? `${baseId}__${variantId}` : baseId;
}

function matchesCartItem(item, targetKeyOrId) {
  const target = String(targetKeyOrId);
  if (item.cartItemKey) {
    return item.cartItemKey === target || String(item.id) === target;
  }
  return String(item.id) === target;
}

function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TO_CART: {
      const { product, quantity = 1, variant = null } = action.payload;
      if (!product) return state;

      const qtyToAdd = Math.max(1, parseInt(quantity, 10) || 1);
      const selectedVariant =
        variant ||
        (product.variantId
          ? { id: product.variantId, label: product.variantLabel || null, priceDelta: 0 }
          : null);
      const cartItemKey = getCartItemKey(product, selectedVariant);
      const unitPrice = product.price + (selectedVariant?.priceDelta || 0);

      const existingIndex = state.items.findIndex((item) =>
        item.cartItemKey
          ? item.cartItemKey === cartItemKey
          : String(item.id) === String(product.id) && !selectedVariant?.id
      );

      if (existingIndex > -1) {
        return {
          ...state,
          items: state.items.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + qtyToAdd }
              : item
          )
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            ...product,
            price: unitPrice,
            variantId: selectedVariant?.id || null,
            variantLabel: selectedVariant?.label || null,
            cartItemKey,
            quantity: qtyToAdd
          }
        ]
      };
    }

    case REMOVE_FROM_CART: {
      const productId = action.payload;
      return {
        ...state,
        items: state.items.filter((item) => !matchesCartItem(item, productId))
      };
    }

    case INCREASE_QUANTITY: {
      const productId = action.payload;
      return {
        ...state,
        items: state.items.map((item) =>
          matchesCartItem(item, productId)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      };
    }

    case DECREASE_QUANTITY: {
      const productId = action.payload;
      return {
        ...state,
        items: state.items
          .map((item) =>
            matchesCartItem(item, productId)
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0)
      };
    }

    case UPDATE_CART_QUANTITY: {
      const { productId, quantity } = action.payload;
      const qty = parseInt(quantity, 10);
      if (isNaN(qty) || qty <= 0) {
        return {
          ...state,
          items: state.items.filter((item) => !matchesCartItem(item, productId))
        };
      }

      return {
        ...state,
        items: state.items.map((item) =>
          matchesCartItem(item, productId)
            ? { ...item, quantity: qty }
            : item
        )
      };
    }

    case CLEAR_CART:
      return {
        ...state,
        items: []
      };

    default:
      return state;
  }
}

export default cartReducer;
