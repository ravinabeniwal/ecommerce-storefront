import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { items, addToCart } = useCart();
  const inCart = items.find((item) => item.id === product.id)?.quantity;

  return (
    <article className="card">
      <div className="card-image">
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>
      <h2>{product.title}</h2>
      <p className="rating">★ {product.rating?.rate} ({product.rating?.count} reviews)</p>
      <p className="price">${product.price.toFixed(2)}</p>
      <div className="actions">
        <button className="button" onClick={() => addToCart(product)}>
          Add to Cart{inCart ? ` (${inCart})` : ''}
        </button>
        <Link className="button secondary" to={`/product/${product.id}`}>View Details</Link>
      </div>
    </article>
  );
}
