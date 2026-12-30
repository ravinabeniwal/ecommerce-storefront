import { useState } from 'react';
import useFetch from '../useFetch';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import SortFilter from '../components/SortFilter';
import Loader from '../components/Loader';

export default function Home() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');

  const categories = useFetch('/products/categories');
  const products = useFetch(
    category ? `/products/category/${encodeURIComponent(category)}` : '/products'
  );

  const term = search.trim().toLowerCase();
  const visible = (products.data ?? []).filter((p) => p.title.toLowerCase().includes(term));
  if (sort) visible.sort((a, b) => (sort === 'low' ? a.price - b.price : b.price - a.price));

  return (
    <>
      <section className="intro">
        <h1>Find your next favourite</h1>
        <p>Clothing, jewellery and electronics in one place.</p>
      </section>

      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter categories={categories.data ?? []} value={category} onChange={setCategory} />
        <SortFilter value={sort} onChange={setSort} />
      </div>
      {categories.error && <p className="error">Categories could not be loaded. Refresh to try again.</p>}

      {products.loading && <Loader />}
      {products.error && <p className="status error" role="alert">{products.error}</p>}
      {products.data && visible.length === 0 && (
        <p className="status">No products match your search.</p>
      )}
      <div className="grid">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
