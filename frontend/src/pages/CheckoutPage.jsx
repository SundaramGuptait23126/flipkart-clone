import { useState } from 'react';
import { Link } from 'react-router-dom';

const CheckoutPage = () => {
  const [step, setStep] = useState(1);

  const placeOrder = () => {
    alert('Order Placed Successfully. Cash on Delivery selected.');
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 mt-2">
      {/* Left side: Checkout Process */}
      <div className="w-full lg:w-2/3 space-y-4">
        
        {/* Step 1: Login */}
        <div className="bg-white shadow-sm">
          <div className="flex items-center px-6 py-4 bg-flipkart text-white font-medium">
            <span className="w-6 h-6 rounded-sm bg-white text-flipkart flex items-center justify-center mr-4 text-sm">1</span>
            <div className="flex-1">LOGIN</div>
            {step > 1 && (
              <button 
                className="text-white border px-4 py-1 hover:bg-white hover:text-flipkart rounded-sm text-sm"
                onClick={() => setStep(1)}
              >
                Change
              </button>
            )}
          </div>
          {step === 1 && (
            <div className="p-6 ml-10">
              <p className="mb-2 text-gray-600">+91 9876543210</p>
              <button 
                className="bg-[#fb641b] text-white px-8 py-3 rounded-sm font-medium shadow-md uppercase"
                onClick={() => setStep(2)}
              >
                Continue Checkout
              </button>
            </div>
          )}
        </div>

        {/* Step 2: Delivery Address */}
        <div className="bg-white shadow-sm">
          <div className={`flex items-center px-6 py-4 font-medium ${step === 2 ? 'bg-flipkart text-white' : 'bg-white text-gray-500 border-b border-gray-100'}`}>
            <span className={`w-6 h-6 rounded-sm flex items-center justify-center mr-4 text-sm ${step === 2 ? 'bg-white text-flipkart' : 'bg-gray-100 text-gray-500'}`}>2</span>
            <div className={`flex-1 ${step === 2 ? 'text-white' : 'text-gray-500'}`}>DELIVERY ADDRESS</div>
            {step > 2 && (
               <button 
                className="text-flipkart border border-flipkart px-4 py-1 hover:bg-gray-50 rounded-sm text-sm"
                onClick={() => setStep(2)}
              >
                Change
              </button>
            )}
          </div>
          {step === 2 && (
            <div className="p-6 ml-10 bg-[#f5faff]">
              <div className="flex items-start">
                <input type="radio" className="mt-1 mr-4" checked readOnly/>
                <div>
                  <h4 className="font-semibold text-gray-800">John Doe <span className="font-normal border ml-2 text-xs px-2 py-0.5 rounded-sm bg-gray-200">HOME</span></h4>
                  <p className="text-sm mt-1 mb-4 text-gray-600">123, Main Street, Koramangala, Bengaluru, Karnataka - 560034</p>
                  <button 
                    className="bg-[#fb641b] text-white px-8 py-3 rounded-sm font-medium shadow-md uppercase"
                    onClick={() => setStep(3)}
                  >
                    Deliver Here
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Step 3: Order Summary */}
        <div className="bg-white shadow-sm">
          <div className={`flex items-center px-6 py-4 font-medium ${step === 3 ? 'bg-flipkart text-white' : 'bg-white text-gray-500 border-b border-gray-100'}`}>
            <span className={`w-6 h-6 rounded-sm flex items-center justify-center mr-4 text-sm ${step === 3 ? 'bg-white text-flipkart' : 'bg-gray-100 text-gray-500'}`}>3</span>
            <div className={`flex-1 ${step === 3 ? 'text-white' : 'text-gray-500'}`}>ORDER SUMMARY</div>
            {step > 3 && (
               <button 
                className="text-flipkart border border-flipkart px-4 py-1 hover:bg-gray-50 rounded-sm text-sm"
                onClick={() => setStep(3)}
              >
                Change
              </button>
            )}
          </div>
          {step === 3 && (
            <div className="p-6 pl-12 pr-6 border-b">
              <div className="flex justify-between border-b pb-4 mb-4">
                <div className="flex">
                  <img src="https://via.placeholder.com/150" alt="product" className="w-16 h-16 object-cover mr-4"/>
                  <div>
                    <h4 className="font-medium text-gray-800">Sample Product 1</h4>
                    <p className="text-gray-500 text-xs mt-1">Quantity: 1</p>
                    <p className="text-gray-800 font-semibold mt-2">₹599</p>
                  </div>
                </div>
                <div className="text-sm">
                  <p>Delivery by <span className="font-semibold">Tommorrow</span> | <span className="text-green-600 line-through mr-1">₹40</span> <span className="text-green-600">Free</span></p>
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button 
                  className="bg-[#fb641b] text-white px-8 py-3 rounded-sm font-medium shadow-md uppercase"
                  onClick={() => setStep(4)}
                >
                  Continue
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Step 4: Payment Options */}
        <div className="bg-white shadow-sm">
          <div className={`flex items-center px-6 py-4 font-medium ${step === 4 ? 'bg-flipkart text-white' : 'bg-white text-gray-500'}`}>
            <span className={`w-6 h-6 rounded-sm flex items-center justify-center mr-4 text-sm ${step === 4 ? 'bg-white text-flipkart' : 'bg-gray-100 text-gray-500'}`}>4</span>
            <div className={`flex-1 ${step === 4 ? 'text-white' : 'text-gray-500'}`}>PAYMENT OPTIONS</div>
          </div>
          {step === 4 && (
            <div className="p-6">
              <label className="flex items-center space-x-3 mb-6 p-4 border rounded-sm hover:bg-gray-50 cursor-pointer">
                <input type="radio" name="payment" value="cod" defaultChecked />
                <span className="font-semibold text-gray-700">Cash on Delivery</span>
              </label>
              <label className="flex items-center space-x-3 mb-6 p-4 border rounded-sm hover:bg-gray-50 cursor-pointer text-gray-400">
                <input type="radio" name="payment" value="card" disabled />
                <span className="font-semibold">Credit/Debit/ATM Card (Disabled for clone demo)</span>
              </label>
              
              <div className="flex justify-end pt-4 border-t mt-4">
                <button 
                  className="bg-[#fb641b] text-white px-8 py-3 rounded-sm font-bold text-lg shadow-md uppercase w-full md:w-auto"
                  onClick={placeOrder}
                >
                  Confirm Order
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Right side: Price Details */}
      <div className="w-full lg:w-1/3">
        <div className="bg-white shadow-sm p-4 sticky top-20">
          <h3 className="text-gray-500 font-medium uppercase border-b border-gray-100 pb-3 mb-4">Price Details</h3>
          <div className="space-y-4 mb-4 border-b border-dashed border-gray-200 pb-4">
            <div className="flex justify-between items-center text-sm">
              <span>Price (1 item)</span>
              <span>₹599</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span>Delivery Charges</span>
              <span className="text-green-600">Free</span>
            </div>
          </div>
          <div className="flex justify-between items-center font-bold text-lg mb-4 border-b border-dashed border-gray-200 pb-4">
            <span>Amount Payable</span>
            <span>₹599</span>
          </div>
          <div className="flex justify-between items-center font-bold text-sm text-green-600 mb-4 pb-4">
            Your Total Savings on this order ₹200
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
