import { useState } from 'react';

const ProfilePage = () => {
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john@example.com');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
    } else {
      alert('Profile Updated');
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 mt-2">
      {/* Sidebar */}
      <div className="w-full md:w-1/4">
        <div className="bg-white p-4 shadow-sm mb-4 flex items-center space-x-4">
          <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/profile-pic-male_4811a1.svg" alt="profile" className="w-12 h-12" />
          <div>
            <div className="text-xs text-gray-500">Hello,</div>
            <div className="font-semibold text-gray-800">{name}</div>
          </div>
        </div>
        
        <div className="bg-white shadow-sm">
          <div className="border-b border-gray-100">
            <div className="px-6 py-4 flex items-center text-gray-500 font-semibold uppercase hover:text-flipkart cursor-pointer">
              <span className="mr-4 text-flipkart">📁</span> My Orders
            </div>
            <div className="px-6 py-4 flex items-center text-gray-500 font-semibold uppercase hover:text-flipkart cursor-pointer bg-blue-50 text-flipkart">
              <span className="mr-4 text-flipkart">👤</span> Account Settings
            </div>
            <div className="pl-14 pb-4 bg-blue-50">
              <div className="text-sm font-medium text-flipkart mb-3 cursor-pointer">Profile Information</div>
              <div className="text-sm text-gray-500 mb-3 hover:text-flipkart cursor-pointer">Manage Addresses</div>
              <div className="text-sm text-gray-500 hover:text-flipkart cursor-pointer">PAN Card Information</div>
            </div>
            <div className="px-6 py-4 flex items-center text-gray-500 font-semibold uppercase hover:text-flipkart cursor-pointer">
              <span className="mr-4 text-flipkart">💳</span> Payments
            </div>
            <div className="px-6 py-4 w-full text-left flex items-center text-gray-500 font-semibold uppercase hover:text-flipkart cursor-pointer">
              <span className="mr-4 text-flipkart">🔌</span> Logout
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full md:w-3/4 bg-white shadow-sm p-8">
        <h2 className="text-lg font-semibold mb-6 flex items-center space-x-4">
          Personal Information 
          <span className="text-sm text-flipkart font-medium cursor-pointer ml-4">Edit</span>
        </h2>

        <form onSubmit={submitHandler} className="max-w-md space-y-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="w-full bg-gray-50 border border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:border-flipkart"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Email Address</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="w-full bg-gray-50 border border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:border-flipkart"
            />
          </div>
          
          <h2 className="text-lg font-semibold mt-8 mb-4">Update Password</h2>
          
          <div>
            <label className="block text-xs text-gray-500 mb-1">New Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="w-full bg-gray-50 border border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:border-flipkart"
              placeholder="Leave blank to keep current"
            />
          </div>
          <div className="mb-6">
            <label className="block text-xs text-gray-500 mb-1">Confirm New Password</label>
            <input 
              type="password" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
              className="w-full bg-gray-50 border border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:border-flipkart"
              placeholder="Confirm new password"
            />
          </div>

          <button type="submit" className="bg-flipkart text-white px-8 py-2 rounded-sm font-medium shadow-sm hover:shadow-md">
            SAVE
          </button>
        </form>

        <h2 className="text-lg font-semibold mt-10 mb-4 border-b pb-2 text-gray-800">Recent Orders</h2>
        <div className="flex border p-4 items-center mb-4 rounded-sm hover:-translate-y-1 transition duration-200 cursor-pointer shadow-sm">
          <img src="https://via.placeholder.com/150" alt="Item" className="w-16 h-16 object-cover mr-4"/>
          <div className="flex-1">
            <h4 className="font-medium text-gray-800">Sample Product 1</h4>
            <p className="text-sm text-gray-500">Color: Black</p>
          </div>
          <div className="text-right">
            <p className="font-semibold">₹599</p>
            <p className="text-green-600 text-sm font-medium flex items-center">
              <span className="w-2 h-2 rounded-full bg-green-600 inline-block mr-2"></span>
              Delivered on Oct 24
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
