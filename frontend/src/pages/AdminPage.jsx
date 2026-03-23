import { useState } from 'react';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('products');

  return (
    <div className="flex flex-col md:flex-row gap-4 mt-2 h-full">
      {/* Sidebar */}
      <div className="w-full md:w-1/4 bg-white shadow-sm h-full rounded-sm">
        <div className="bg-gray-800 text-white p-4 font-bold text-lg rounded-t-sm">
          Admin Dashboard
        </div>
        <div className="flex flex-col">
          <button 
            className={`text-left px-6 py-4 font-medium border-b hover:bg-gray-50 ${activeTab === 'products' ? 'text-flipkart border-l-4 border-l-flipkart bg-blue-50' : 'text-gray-600 border-l-4 border-l-transparent'}`}
            onClick={() => setActiveTab('products')}
          >
            Products
          </button>
          <button 
            className={`text-left px-6 py-4 font-medium border-b hover:bg-gray-50 ${activeTab === 'users' ? 'text-flipkart border-l-4 border-l-flipkart bg-blue-50' : 'text-gray-600 border-l-4 border-l-transparent'}`}
            onClick={() => setActiveTab('users')}
          >
            Users
          </button>
          <button 
            className={`text-left px-6 py-4 font-medium border-b hover:bg-gray-50 ${activeTab === 'orders' ? 'text-flipkart border-l-4 border-l-flipkart bg-blue-50' : 'text-gray-600 border-l-4 border-l-transparent'}`}
            onClick={() => setActiveTab('orders')}
          >
            Orders
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full md:w-3/4 bg-white shadow-sm min-h-[500px] p-6 rounded-sm">
        
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">Products</h2>
              <button className="bg-flipkart text-white px-4 py-2 rounded-sm shadow-sm font-medium flex items-center">
                + Add New Product
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                    <th className="py-3 px-6 text-left">ID</th>
                    <th className="py-3 px-6 text-left">NAME</th>
                    <th className="py-3 px-6 text-left">PRICE</th>
                    <th className="py-3 px-6 text-left">CATEGORY</th>
                    <th className="py-3 px-6 text-left">BRAND</th>
                    <th className="py-3 px-6 text-center">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 text-sm font-light">
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-6 text-left whitespace-nowrap"><span className="font-medium">654321...</span></td>
                    <td className="py-3 px-6 text-left">Sample Product 1</td>
                    <td className="py-3 px-6 text-left">₹599</td>
                    <td className="py-3 px-6 text-left">Electronics</td>
                    <td className="py-3 px-6 text-left">Samsung</td>
                    <td className="py-3 px-6 text-center text-xl flex justify-center space-x-2">
                       <button className="text-flipkart hover:opacity-80">✎</button>
                       <button className="text-red-500 hover:opacity-80">🗑</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Users</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                    <th className="py-3 px-6 text-left">ID</th>
                    <th className="py-3 px-6 text-left">NAME</th>
                    <th className="py-3 px-6 text-left">EMAIL</th>
                    <th className="py-3 px-6 text-center">ADMIN</th>
                    <th className="py-3 px-6 text-center">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 text-sm font-light">
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-6 text-left whitespace-nowrap"><span className="font-medium">123456...</span></td>
                    <td className="py-3 px-6 text-left">Admin User</td>
                    <td className="py-3 px-6 text-left">admin@example.com</td>
                    <td className="py-3 px-6 text-center"><span className="bg-green-200 text-green-700 py-1 px-3 rounded-full text-xs">Yes</span></td>
                    <td className="py-3 px-6 text-center text-xl flex justify-center space-x-2">
                       <button className="text-flipkart hover:opacity-80">✎</button>
                       <button className="text-red-500 hover:opacity-80">🗑</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Orders</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                    <th className="py-3 px-6 text-left">ID</th>
                    <th className="py-3 px-6 text-left">USER</th>
                    <th className="py-3 px-6 text-left">DATE</th>
                    <th className="py-3 px-6 text-left">TOTAL</th>
                    <th className="py-3 px-6 text-center">DELIVERED</th>
                    <th className="py-3 px-6 text-center">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 text-sm font-light">
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-6 text-left whitespace-nowrap"><span className="font-medium">987654...</span></td>
                    <td className="py-3 px-6 text-left">John Doe</td>
                    <td className="py-3 px-6 text-left">2023-10-24</td>
                    <td className="py-3 px-6 text-left">₹599</td>
                    <td className="py-3 px-6 text-center"><span className="bg-red-200 text-red-700 py-1 px-3 rounded-full text-xs">No</span></td>
                    <td className="py-3 px-6 text-center text-xs flex justify-center space-x-2">
                       <button className="bg-flipkart text-white px-3 py-1 rounded-sm shadow-sm hover:opacity-80 font-bold">Details</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminPage;
