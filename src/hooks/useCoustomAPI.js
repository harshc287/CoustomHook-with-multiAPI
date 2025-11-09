import { useEffect, useState } from 'react';

const useCoustomAPI = (initialUrl) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchApi = async () => {
    try {
      setLoading(true);
      const response = await fetch(initialUrl);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setProducts(data);
      setError(null); // ✅ clear previous errors
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApi();
  }, [initialUrl]);

  return { products, loading, error };
};

export default useCoustomAPI;

