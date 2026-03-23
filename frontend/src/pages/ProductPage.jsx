import { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import CartContext from '../context/CartContext';

const ProductPage = () => {
  const { id: productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/api/products/${productId}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Error fetching product');
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  const addToCartHandler = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  if (loading) return <h2 className="text-center mt-10">Loading...</h2>;
  if (error) return <h2 className="text-center text-red-500 mt-10">{error}</h2>;

  return (
    <div className="bg-white p-4 md:p-8 shadow-sm">
      <Link className="mb-4 inline-block text-flipkart hover:underline font-medium" to="/">
        Go Back
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
        
        {/* Product Image */}
        <div className="lg:col-span-5 flex flex-col items-center border border-gray-100 p-4">
          <img 
            src={product.image || 'https://via.placeholder.com/600'} 
            alt={product.name} 
            className="w-full max-h-96 object-contain"
          />
          <div className="flex w-full mt-6 space-x-4">
            <button 
              onClick={addToCartHandler}
              className="flex-1 bg-[#ff9f00] text-white py-3 px-2 font-bold text-lg rounded-sm shadow-md hover:shadow-lg transition">
              ADD TO CART
            </button>
            <button 
              className="flex-1 bg-[#fb641b] text-white py-3 px-2 font-bold text-lg rounded-sm shadow-md hover:shadow-lg transition">
              BUY NOW
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:col-span-7">
          <h1 className="text-2xl text-gray-800 mb-2">{product.name}</h1>
          <div className="flex items-center space-x-3 mb-4">
            <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-sm font-bold flex items-center">
              {product.rating} ★
            </span>
            <span className="text-gray-500 text-sm font-medium">{product.numReviews} Ratings & Reviews</span>
            <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_62673a.png" alt="f-assured" className="h-5" />
          </div>

          <div className="text-3xl font-medium text-gray-900 mb-1">₹{product.price}</div>
          <div className="text-sm text-green-700 font-bold mb-6">Available offers</div>

          {/* Description */}
          <div className="border border-gray-100 rounded-sm p-4">
            <h3 className="font-semibold text-gray-800 border-b border-gray-100 pb-2 mb-2">Description</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
          </div>

          {/* Quantity Selector (Only if in stock) */}
          {product.countInStock > 0 ? (
            <div className="mt-6 flex items-center space-x-4">
              <span className="font-semibold text-gray-800">Quantity:</span>
              <select 
                value={qty} 
                onChange={(e) => setQty(Number(e.target.value))}
                className="border p-2 rounded-sm"
              >
                {[...Array(product.countInStock).keys()].map(x => (
                  <option key={x + 1} value={x + 1}>{x + 1}</option>
                ))}
              </select>
            </div>
          ) : (
            <div className="mt-6 text-red-600 font-bold text-lg">Out Of Stock</div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ProductPage;
