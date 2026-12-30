import { useEffect, useState } from 'react';

const BASE_URL = 'https://fakestoreapi.com';

export default function useFetch(path) {
  const [result, setResult] = useState({ path: null, data: null, error: '' });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(BASE_URL + path, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        const data = await response.json();
        setResult({ path, data, error: '' });
      } catch (err) {
        if (err.name !== 'AbortError') {
          setResult({ path, data: null, error: 'Could not load data. Refresh to try again.' });
        }
      }
    }

    load();
    return () => controller.abort();
  }, [path]);

  const loading = result.path !== path;
  return { data: loading ? null : result.data, error: loading ? '' : result.error, loading };
}
