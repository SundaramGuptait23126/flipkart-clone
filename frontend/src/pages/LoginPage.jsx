import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorLocal, setErrorLocal] = useState('');

  const navigate = useNavigate();
  const { search } = useLocation();
  const { login, userInfo } = useContext(AuthContext);

  const redirect = search ? search.split('=')[1] : '/';

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [navigate, userInfo, redirect]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      // navigation handled by useEffect
    } catch (err) {
      setErrorLocal(err || 'Failed to login');
    }
  };

  return (
    <div className="flex justify-center items-center h-[calc(100vh-140px)] bg-gray-100">
      <div className="flex bg-white shadow-lg w-full max-w-4xl h-[500px]">
        {/* Left Side (Blue Banner) */}
        <div className="hidden md:flex flex-col w-[40%] bg-blue-500 p-8 text-white h-full relative">
          <h2 className="text-3xl font-semibold mb-4">Login</h2>
          <p className="text-lg leading-relaxed text-blue-100 font-medium">
            Get access to your Orders, Wishlist and Recommendations
          </p>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
             <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/login_img_c4a81e.png" alt="Login Banner" className="w-[80%]" />
          </div>
        </div>

        {/* Right Side (Login Form) */}
        <div className="w-full md:w-[60%] p-10 flex flex-col justify-center bg-white h-full">
          <form className="flex flex-col flex-1 mt-4" onSubmit={submitHandler}>
            {errorLocal && <div className="text-red-500 text-sm font-semibold mb-4">{errorLocal}</div>}
            
            <div className="relative mb-6">
              <input 
                type="text" 
                id="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="peer w-full border-b-2 border-gray-300 py-2 pt-4 px-0 bg-transparent outline-none focus:border-blue-500 transition-colors"
                placeholder=" "
                required
              />
              <label 
                htmlFor="email" 
                className="absolute text-gray-400 text-sm duration-300 transform -translate-y-4 scale-75 top-4 -z-10 origin-[0] peer-focus:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4"
              >
                Enter Email/Mobile number
              </label>
            </div>
            
            <div className="relative mb-8">
              <input 
                type="password" 
                id="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="peer w-full border-b-2 border-gray-300 py-2 pt-4 px-0 bg-transparent outline-none focus:border-blue-500 transition-colors"
                placeholder=" "
                required
              />
              <label 
                htmlFor="password" 
                className="absolute text-gray-400 text-sm duration-300 transform -translate-y-4 scale-75 top-4 -z-10 origin-[0] peer-focus:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4"
              >
                Enter Password
              </label>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 text-blue-500 text-sm font-semibold cursor-pointer hover:underline">
                Forgot?
              </div>
            </div>

            <p className="text-xs text-gray-500 mb-6">
              By continuing, you agree to Flipkart's <span className="text-blue-500 cursor-pointer">Terms of Use</span> and <span className="text-blue-500 cursor-pointer">Privacy Policy</span>.
            </p>

            <button type="submit" className="w-full bg-[#fb641b] text-white py-[14px] rounded-[2px] font-semibold text-[15px] shadow-sm mb-4">
              Login
            </button>
            <div className="text-center font-medium my-3 text-gray-400 text-[15px]">OR</div>
            <button type="button" className="w-full bg-white text-blue-500 py-[14px] rounded-[2px] font-semibold text-[15px] shadow-sm border border-gray-200">
              Request OTP
            </button>
          </form>

          <div className="text-center mt-auto pb-4">
            <Link to="/register" className="text-blue-500 font-semibold text-sm hover:underline cursor-pointer">
              New to Flipkart? Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
