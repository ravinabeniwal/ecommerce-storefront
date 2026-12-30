import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'cart';

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage may be blocked; the cart still works for this visit.
    }
  }, [items]);

  function addToCart({ id, title, price, image }) {
    setItems((current) =>
      current.some((item) => item.id === id)
        ? current.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
        : [...current, { id, title, price, image, quantity: 1 }]
    );
  }

  function changeQuantity(id, amount) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item
      )
    );
  }

  function removeFromCart(id) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  // Add in cents to avoid floating point errors.
  const grandTotal =
    items.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0) / 100;

  return (
    <CartContext.Provider
      value={{ items, addToCart, changeQuantity, removeFromCart, totalQuantity, grandTotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);
