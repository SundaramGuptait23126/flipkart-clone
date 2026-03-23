import { useState, useEffect } from 'react';
import axios from 'axios';
import Product from '../components/Product';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('/api/products');
        setProducts(data.products || []);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Error fetching products');
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      {/* Banner Placeholder */}
      <div className="w-full bg-white h-48 md:h-64 mb-6 flex items-center justify-center shadow-sm">
        <h2 className="text-3xl font-bold text-gray-300">Promo Banner Goes Here</h2>
      </div>

      <div className="bg-white p-4 shadow-sm mb-4">
        <h2 className="text-2xl font-bold pb-2 border-b-2 border-gray-100 mb-6 flex justify-between items-center">
          Best of Electronics
          <button className="bg-flipkart text-white text-sm px-4 py-2 rounded-sm font-semibold shadow-md">VIEW ALL</button>
        </h2>

        {loading ? (
          <h2 className="text-center text-lg my-10">Loading Products...</h2>
        ) : error ? (
          <h2 className="text-center text-red-500 my-10">{error}</h2>
        ) : products.length === 0 ? (
          <h2 className="text-center text-gray-500 my-10">No Products Available</h2>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {products.map((product) => (
              <Product key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default HomePage;
