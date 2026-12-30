import { Link, useParams } from 'react-router-dom';
import useFetch from '../useFetch';
import Loader from '../components/Loader';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const { data: product, loading, error } = useFetch(`/products/${encodeURIComponent(id)}`);
  const { items, addToCart } = useCart();

  if (loading) return <Loader />;

  const inCart = items.find((item) => item.id === product?.id)?.quantity;

  return (
    <>
      <Link to="/" className="back">Back to products</Link>
      {error || !product ? (
        <p className="status error" role="alert">
          {error ? 'This product could not be loaded. It may not exist.' : 'Product not found.'}
        </p>
      ) : (
        <article className="details">
          <div className="details-image">
            <img src={product.image} alt={product.title} />
          </div>
          <div>
            <h1>{product.title}</h1>
            <p className="category">Category: {product.category}</p>
            <p className="rating">★ {product.rating?.rate} ({product.rating?.count} reviews)</p>
            <p className="price large">${product.price.toFixed(2)}</p>
            <p>{product.description}</p>
            <button className="button" onClick={() => addToCart(product)}>
              Add to Cart{inCart ? ` (${inCart})` : ''}
            </button>
          </div>
        </article>
      )}
    </>
  );
}
