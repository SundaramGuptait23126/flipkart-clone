import { useState } from 'react';
import { Link } from 'react-router-dom';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match!');
    } else {
      console.log('Register attempt', name, email, password);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[70vh]">
      <div className="flex w-full max-w-3xl shadow-lg bg-white rounded-sm overflow-hidden">
        
        {/* Left Side Info */}
        <div className="hidden md:flex flex-col justify-between bg-flipkart text-white w-2/5 p-8 pr-12">
          <div>
            <h2 className="text-3xl font-semibold mb-3">Looks like you're new here!</h2>
            <p className="text-gray-200 text-lg leading-snug">Sign up with your mobile number to get started</p>
          </div>
          <div className="mt-8">
            <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/login_img_c4a81e.png" alt="Register Banner" className="w-full" />
          </div>
        </div>

        {/* Right Side Form */}
        <div className="w-full md:w-3/5 p-8 flex flex-col justify-center">
          <form onSubmit={submitHandler} className="space-y-6">
            
            <div className="relative">
              <input 
                type="text" 
                id="name" 
                className="peer border-b-2 border-gray-300 focus:border-flipkart w-full py-2 placeholder-transparent focus:outline-none" 
                placeholder="Enter Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <label 
                htmlFor="name" 
                className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-gray-500 peer-focus:text-sm">
                Enter Your Name
              </label>
            </div>

            <div className="relative">
              <input 
                type="email" 
                id="email" 
                className="peer border-b-2 border-gray-300 focus:border-flipkart w-full py-2 placeholder-transparent focus:outline-none" 
                placeholder="Enter Email/Mobile number"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label 
                htmlFor="email" 
                className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-gray-500 peer-focus:text-sm">
                Enter Email/Mobile number
              </label>
            </div>

            <div className="relative">
              <input 
                type="password" 
                id="password" 
                className="peer border-b-2 border-gray-300 focus:border-flipkart w-full py-2 placeholder-transparent focus:outline-none" 
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label 
                htmlFor="password" 
                className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-gray-500 peer-focus:text-sm">
                Enter Password
              </label>
            </div>

            <div className="relative">
              <input 
                type="password" 
                id="confirmPassword" 
                className="peer border-b-2 border-gray-300 focus:border-flipkart w-full py-2 placeholder-transparent focus:outline-none" 
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <label 
                htmlFor="confirmPassword" 
                className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-gray-500 peer-focus:text-sm">
                Confirm Password
              </label>
            </div>

            <button type="submit" className="w-full bg-[#fb641b] text-white py-3 font-semibold shadow-md rounded-sm mt-4 hover:shadow-lg">
              Continue
            </button>
          </form>

          <div className="mt-8 text-center border-t border-gray-100 pt-6">
            <Link to="/login" className="text-[#2874f0] font-medium px-4 py-2 border border-gray-300 shadow-sm w-full block hover:shadow-md transition">
              Existing User? Log in
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RegisterPage;
