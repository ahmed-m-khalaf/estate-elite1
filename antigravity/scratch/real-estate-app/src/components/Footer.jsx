import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 dark:bg-black text-white mt-16 pt-12 pb-4">
      <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <i className="fas fa-home"></i> Estate<span className="text-blue-400">Elite</span>
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Your trusted partner in finding the perfect property. We connect you with the best real estate opportunities.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-4 text-gray-200">Quick Links</h4>
          <ul className="space-y-3">
            <li>
              <Link to="/" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2 text-sm">
                <i className="fas fa-chevron-right text-xs"></i> Home
              </Link>
            </li>
            <li>
              <Link to="/properties" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2 text-sm">
                <i className="fas fa-chevron-right text-xs"></i> Properties
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2 text-sm">
                <i className="fas fa-chevron-right text-xs"></i> Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-4 text-gray-200">Contact Info</h4>
          <ul className="space-y-3">
            <li>
              <a href="mailto:ahmdalmhmwd939@gmail.com" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2 text-sm">
                <i className="fas fa-envelope w-5"></i> ahmdalmhmwd939@gmail.com
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/ahmedmkhalaf1/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2 text-sm">
                <i className="fab fa-instagram w-5"></i> @ahmedmkhalaf1
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/ahmed-m-khalaf-9157aa319" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2 text-sm">
                <i className="fab fa-linkedin w-5"></i> Ahmed M. Khalaf
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-4 text-gray-200">Follow Us</h4>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/ahmedmkhalaf1/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://www.linkedin.com/in/ahmed-m-khalaf-9157aa319" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="mailto:ahmdalmhmwd939@gmail.com" className="w-10 h-10 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="text-center pt-8 mt-8 border-t border-gray-700 text-gray-500 text-sm">
        <p>&copy; 2024 EstateElite. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
