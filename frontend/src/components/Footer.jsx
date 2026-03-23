const Footer = () => {
  return (
    <footer className="bg-[#172337] text-gray-300 border-t border-gray-700 pt-10 pb-6 text-sm">
      <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        <div>
          <h4 className="text-gray-500 font-semibold mb-3">ABOUT</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Contact Us</a></li>
            <li><a href="#" className="hover:text-white">About Us</a></li>
            <li><a href="#" className="hover:text-white">Careers</a></li>
            <li><a href="#" className="hover:text-white">Flipkart Stories</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-gray-500 font-semibold mb-3">HELP</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Payments</a></li>
            <li><a href="#" className="hover:text-white">Shipping</a></li>
            <li><a href="#" className="hover:text-white">Cancellation & Returns</a></li>
            <li><a href="#" className="hover:text-white">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-gray-500 font-semibold mb-3">CONSUMER POLICY</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Cancellation & Returns</a></li>
            <li><a href="#" className="hover:text-white">Terms Of Use</a></li>
            <li><a href="#" className="hover:text-white">Security</a></li>
            <li><a href="#" className="hover:text-white">Privacy</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-gray-500 font-semibold mb-3">SOCIAL</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Facebook</a></li>
            <li><a href="#" className="hover:text-white">Twitter</a></li>
            <li><a href="#" className="hover:text-white">YouTube</a></li>
          </ul>
        </div>
        
        <div className="col-span-2 md:col-span-4 lg:col-span-2 border-t lg:border-t-0 lg:border-l border-gray-700 pt-6 lg:pt-0 lg:pl-6">
          <h4 className="text-gray-500 font-semibold mb-3">Mail Us:</h4>
          <p className="mb-4">
            Flipkart Internet Private Limited, <br/>
            Buildings Alyssa, Begonia & <br/>
            Clove Embassy Tech Village, <br/>
            Outer Ring Road, Devarabeesanahalli Village, <br/>
            Bengaluru, 560103, <br/>
            Karnataka, India
          </p>
        </div>
      </div>
      <div className="text-center mt-10 border-t border-gray-700 pt-6 flex justify-between items-center px-4">
        <span>© 2007-{new Date().getFullYear()} Flipkart.com</span>
        <div className="flex space-x-4">
          <span className="flex items-center">Sell On Flipkart</span>
          <span className="flex items-center">Advertise</span>
          <span className="flex items-center">Gift Cards</span>
          <span className="flex items-center">Help Center</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
