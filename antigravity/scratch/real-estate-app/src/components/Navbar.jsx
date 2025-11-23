import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-800 shadow-md transition-colors">
      <div className="max-w-7xl mx-auto px-5 flex justify-between items-center py-4">
        {/* LOGO */}
        <div className="flex items-center">
          <Link to="/" className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <i className="fas fa-home"></i>
            <span>
              Estate<span className="text-blue-600 dark:text-blue-400">Elite</span>
            </span>
          </Link>
        </div>

        {/* HAMBURGER BUTTON (Mobile only) */}
        <button
          className="md:hidden text-gray-800 dark:text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className="fas fa-bars"></i>
        </button>

        {/* MENU */}
        <ul className={`absolute md:static top-full left-0 w-full md:w-auto bg-white dark:bg-gray-800 md:flex md:flex-row flex-col gap-8 md:gap-8 p-5 md:p-0 shadow-lg md:shadow-none ${menuOpen ? 'flex' : 'hidden md:flex'}`}>
          <li>
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium flex items-center gap-2 transition-colors" onClick={() => setMenuOpen(false)}>
              <i className="fas fa-home"></i> Home
            </Link>
          </li>
          <li>
            <Link to="/properties" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium flex items-center gap-2 transition-colors" onClick={() => setMenuOpen(false)}>
              <i className="fas fa-building"></i> Properties
            </Link>
          </li>
          <li>
            <Link to="/contact" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium flex items-center gap-2 transition-colors" onClick={() => setMenuOpen(false)}>
              <i className="fas fa-envelope"></i> Contact
            </Link>
          </li>
        </ul>

        {/* RIGHT SIDE ACTIONS */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button 
            className="text-xl hover:scale-110 transition-transform text-gray-800 dark:text-white" 
            onClick={toggleTheme}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {/* Auth */}
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-gray-700 dark:text-gray-300 font-medium flex items-center gap-2">
                <i className="fas fa-user"></i> {user.name}
              </span>
              <button 
                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded flex items-center gap-2 transition-colors" 
                onClick={logout}
              >
                <i className="fas fa-sign-out-alt"></i> Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="bg-blue-600 hover:opacity-80 text-white px-6 py-2 rounded flex items-center gap-2 transition-opacity">
              <i className="fas fa-sign-in-alt"></i> Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
