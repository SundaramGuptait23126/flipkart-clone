import { Link } from 'react-router-dom';
import { Search, ShoppingCart, ChevronDown, User, Heart } from 'lucide-react';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import CartContext from '../context/CartContext';

const Header = () => {
  const { userInfo, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);

  return (
    <header className="bg-flipkart sticky top-0 z-50 shadow-md">
      <div className="max-w-[1248px] mx-auto px-4 md:px-0">
        <div className="flex items-center justify-between h-[60px] md:h-[72px]">
          
          {/* Logo */}
          <Link to="/" className="flex flex-col flex-shrink-0 md:mr-8 items-end">
            <span className="text-white font-bold text-xl tracking-tight italic">Flipkart</span>
            <span className="text-gray-300 text-[11px] italic relative -top-1 hover:underline flex items-center">
              Explore <span className="text-yellow-400 font-bold ml-1">Plus</span>
              <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/plus_aef861.png" alt="Plus" className="w-[10px] ml-[2px]" />
            </span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-grow max-w-[500px] relative">
            <input 
              type="text" 
              placeholder="Search for products, brands and more" 
              className="w-full py-[10px] px-4 rounded-sm outline-none text-[15px] shadow-sm text-gray-800"
            />
            <button className="absolute right-0 top-0 h-full px-4 text-flipkart bg-white rounded-r-sm font-semibold opacity-90 transition-opacity hover:opacity-100">
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6 md:space-x-8 text-white font-medium text-[15px]">
            {userInfo ? (
              <div className="group relative cursor-pointer flex items-center h-full py-4">
                <span className="flex items-center">{userInfo.name} <ChevronDown className="w-4 h-4 ml-1 group-hover:rotate-180 transition-transform duration-200" /></span>
                {/* Dropdown Menu */}
                <div className="absolute top-14 left-1/2 -translate-x-1/2 w-60 bg-white text-gray-800 shadow-lg rounded-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                   <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-b-[8px] border-transparent border-b-white"></div>
                   <div className="flex flex-col py-2">
                     <Link to="/profile" className="px-4 py-3 flex items-center hover:bg-gray-50 border-b border-gray-100/50">
                        <User className="w-4 h-4 mr-3 text-flipkart" />
                        <span>My Profile</span>
                     </Link>
                     <div className="px-4 py-3 flex items-center hover:bg-gray-50 border-b border-gray-100/50">
                        <Heart className="w-4 h-4 mr-3 text-flipkart" />
                        <span>Wishlist</span>
                     </div>
                     <Link to="/admin" className="px-4 py-3 flex items-center hover:bg-gray-50 border-b border-gray-100/50">
                        <span className="mr-3 text-flipkart">⚙️</span>
                        <span>Admin</span>
                     </Link>
                     <div onClick={logout} className="px-4 py-3 flex items-center hover:bg-gray-50 cursor-pointer text-gray-600">
                        <span className="mr-3 text-flipkart">🔌</span>
                        <span>Logout</span>
                     </div>
                   </div>
                </div>
              </div>
            ) : (
              <Link to="/login" className="bg-white text-flipkart px-10 py-[6px] rounded-sm font-semibold shadow-sm hover:shadow-md transition-shadow">
                Login
              </Link>
            )}

            <div className="group relative cursor-pointer flex items-center h-full py-4 hidden md:flex">
              <span className="flex items-center">More <ChevronDown className="w-4 h-4 ml-1 group-hover:rotate-180 transition-transform duration-200" /></span>
            </div>

            <Link to="/cart" className="flex items-center hover:opacity-80 transition-opacity relative">
              <div className="relative">
                <ShoppingCart className="w-5 h-5 mr-1" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-[10px] font-bold px-[6px] py-[1px] rounded-full border border-yellow-400">
                    {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                  </span>
                )}
              </div>
              <span className="hidden md:block">Cart</span>
            </Link>
          </div>
        </div>

        {/* Mobile Search - Visible only on small screens */}
        <div className="pb-3 md:hidden relative">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full py-2 px-4 rounded-sm outline-none text-sm text-gray-800"
          />
          <button className="absolute right-0 top-0 h-full pb-3 px-3 text-gray-500">
            <Search className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
