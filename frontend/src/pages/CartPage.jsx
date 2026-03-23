import { Link } from 'react-router-dom';

const CartPage = () => {
  // Placeholder cart items
  const cartItems = [
    {
      product: '1',
      name: 'Sample Product 1',
      image: 'https://via.placeholder.com/150',
      price: 599,
      qty: 1,
      countInStock: 5,
    },
    {
      product: '2',
      name: 'Sample Product 2',
      image: 'https://via.placeholder.com/150',
      price: 1299,
      qty: 2,
      countInStock: 3,
    }
  ];

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

  return (
    <div className="flex flex-col lg:flex-row gap-4 mt-2">
      {/* Left side: Cart Items */}
      <div className="w-full lg:w-2/3 bg-white shadow-sm p-4">
        <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
          <h2 className="text-xl font-medium">My Cart ({totalItems})</h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm">Deliver to:</span>
            <select className="border-b border-gray-300 text-sm focus:outline-none p-1 font-medium bg-transparent">
              <option>Bengaluru 560103</option>
              <option>Mumbai 400001</option>
            </select>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-10">
            <img src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png" alt="Empty Cart" className="mx-auto w-48 mb-4"/>
            <h3 className="text-lg font-medium mb-2">Your cart is empty!</h3>
            <p className="text-gray-500 text-sm mb-4">Add items to it now.</p>
            <Link to="/">
              <button className="bg-flipkart text-white font-medium px-10 py-2 shadow-sm rounded-sm">Shop now</button>
            </Link>
          </div>
        ) : (
          <div>
            {cartItems.map(item => (
              <div key={item.product} className="flex border-b border-gray-100 py-4 max-sm:flex-col">
                <div className="w-full sm:w-1/4 flex flex-col items-center">
                  <img src={item.image} alt={item.name} className="h-24 object-contain mb-4"/>
                  <div className="flex items-center space-x-2">
                    <button className="h-7 w-7 rounded-full border border-gray-300 flex items-center justify-center font-bold text-lg hover:bg-gray-100">-</button>
                    <span className="border border-gray-300 px-4 py-1 text-sm bg-white">{item.qty}</span>
                    <button className="h-7 w-7 rounded-full border border-gray-300 flex items-center justify-center font-bold text-lg hover:bg-gray-100">+</button>
                  </div>
                </div>
                <div className="w-full sm:w-3/4 pl-0 sm:pl-6 mt-4 sm:mt-0 relative">
                  <Link to={`/product/${item.product}`}>
                    <h3 className="text-gray-800 hover:text-flipkart hover:underline line-clamp-2 md:text-lg mb-1">{item.name}</h3>
                  </Link>
                  <p className="text-xs text-gray-500 mb-4">Seller: RetailNet</p>
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-gray-500 line-through text-sm">₹{item.price + 200}</span>
                    <span className="font-semibold text-xl">₹{item.price}</span>
                    <span className="text-green-600 font-medium text-sm">20% Off</span>
                  </div>
                  <div className="flex items-center space-x-6 uppercase font-medium text-sm mt-8">
                    <button className="hover:text-flipkart text-gray-800">Save for later</button>
                    <button className="hover:text-flipkart text-gray-800">Remove</button>
                  </div>
                </div>
              </div>
            ))}
            <div className="flex justify-end pt-4 sticky shadow-[0_-5px_10px_-5px_rgba(0,0,0,0.1)] bottom-0 bg-white">
              <Link to="/checkout">
                <button className="bg-[#fb641b] text-white font-bold text-base px-10 py-3 shadow-md rounded-sm uppercase">Place Order</button>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Right side: Price Details */}
      {cartItems.length > 0 && (
        <div className="w-full lg:w-1/3">
          <div className="bg-white shadow-sm p-4 sticky top-20">
            <h3 className="text-gray-500 font-medium uppercase border-b border-gray-100 pb-3 mb-4">Price Details</h3>
            <div className="space-y-4 mb-4 border-b border-dashed border-gray-200 pb-4">
              <div className="flex justify-between items-center text-sm">
                <span>Price ({totalItems} items)</span>
                <span>₹{totalPrice}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span>Discount</span>
                <span className="text-green-600">- ₹{totalItems * 200}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span>Delivery Charges</span>
                <span className="text-green-600">Free</span>
              </div>
            </div>
            <div className="flex justify-between items-center font-bold text-lg mb-4 border-b border-dashed border-gray-200 pb-4">
              <span>Total Amount</span>
              <span>₹{totalPrice}</span>
            </div>
            <div className="text-green-600 font-medium text-sm">
              You will save ₹{totalItems * 200} on this order
            </div>
          </div>
          <div className="flex items-center mt-6 text-gray-500 space-x-2 px-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check text-gray-400"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
            <span className="text-xs font-semibold">Safe and Secure Payments. Easy returns. 100% Authentic products.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
