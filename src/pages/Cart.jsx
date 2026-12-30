import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, changeQuantity, removeFromCart, totalQuantity, grandTotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="status">
        <h1>Your cart is empty</h1>
        <p>Add something you like and it will show up here.</p>
        <Link to="/" className="button">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <>
      <h1>Your cart</h1>
      <div className="cart">
        <ul className="cart-list">
          {items.map((item) => (
            <li key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />
              <div>
                <h2>{item.title}</h2>
                <p>${item.price.toFixed(2)} each</p>
                <div className="quantity">
                  <button aria-label={`Decrease quantity of ${item.title}`}
                    disabled={item.quantity === 1} onClick={() => changeQuantity(item.id, -1)}>−</button>
                  <span>{item.quantity}</span>
                  <button aria-label={`Increase quantity of ${item.title}`}
                    onClick={() => changeQuantity(item.id, 1)}>+</button>
                  <button className="remove" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
              <strong className="item-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </li>
          ))}
        </ul>
        <aside className="summary">
          <p>Items: {totalQuantity}</p>
          <p className="price large">Total: ${grandTotal.toFixed(2)}</p>
          <Link to="/" className="button secondary">Continue Shopping</Link>
        </aside>
      </div>
    </>
  );
}
