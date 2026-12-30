import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalQuantity } = useCart();

  return (
    <header className="navbar">
      <nav className="container nav-inner">
        <Link to="/" className="logo">Shopfront</Link>
        <div className="nav-links">
          <NavLink to="/" end>Products</NavLink>
          <NavLink to="/cart">
            Cart <span className="badge">{totalQuantity}</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
