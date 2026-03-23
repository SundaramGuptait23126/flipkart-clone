import { Link } from 'react-router-dom';

const Product = ({ product }) => {
  return (
    <div className="group flex flex-col items-center justify-center p-4 transition duration-300 hover:shadow-xl hover:bg-gray-50 border border-transparent rounded-sm cursor-pointer relative bg-white">
      <Link to={`/product/${product._id}`} className="w-full text-center">
        <div className="h-40 w-full mb-4 flex items-center justify-center overflow-hidden">
          {/* Use placeholder image if it fails/is missing initially */}
          <img 
            src={product.image || 'https://via.placeholder.com/150'} 
            alt={product.name} 
            className="max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <h3 className="text-sm font-medium text-gray-800 line-clamp-1">{product.name}</h3>
        <p className="text-green-600 font-semibold mt-1">₹{product.price}</p>
        <p className="text-xs text-gray-500 mt-1 line-clamp-1">{product.brand}</p>
      </Link>
    </div>
  );
};

export default Product;
