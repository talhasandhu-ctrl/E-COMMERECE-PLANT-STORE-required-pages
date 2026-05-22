import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('greenleaf-cart') || '[]');
      const count = cart.reduce((total: number, item: any) => total + item.qty, 0);
      setCartCount(count);
    };

    updateCartCount();
    window.addEventListener('storage', updateCartCount);
    window.addEventListener('cart-updated', updateCartCount);

    return () => {
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cart-updated', updateCartCount);
    };
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/shop', label: 'Shop' },
    { path: '/care-guides', label: 'Care Guides' },
    { path: '/about', label: 'About' },
    { path: '/reviews', label: 'Reviews' },
    { path: '/profile', label: 'Profile' },
    { path: '/contact', label: 'Contact' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/login', label: 'Login' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white dark:bg-gray-800 sticky top-0 z-[100] shadow-[0_2px_10px_rgba(0,0,0,0.05)] dark:shadow-gray-900 transition-colors duration-300">
      {/* Brand */}
      <Link to="/" className="flex items-center font-serif text-2xl font-bold text-[#2d6a4f] dark:text-white">
        <img src="/images/logo.svg" alt="GreenLeaf Logo" className="h-[30px] mr-[10px]" />
        GreenLeaf
      </Link>

      {/* Nav links — desktop */}
      <div className={`items-center gap-6 font-semibold
        ${isMenuOpen
          ? 'flex flex-col absolute top-full left-0 w-full bg-white dark:bg-gray-800 py-4 shadow-[0_5px_10px_rgba(0,0,0,0.05)] dark:shadow-gray-900 z-[100]'
          : 'hidden md:flex'
        }`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`transition-colors duration-300 hover:text-[#2d6a4f] dark:hover:text-[#d8f3dc] ${isActive(link.path) ? 'font-bold text-[#2d6a4f] dark:text-white border-b-2 border-[#f5a623]' : 'text-gray-700 dark:text-gray-300'}`}
            onClick={() => setIsMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4">
        {/* Dark mode toggle */}
        <button
          onClick={toggleTheme}
          className="rounded-full px-3 py-1 border-2 border-[#2d6a4f] dark:border-white text-[#2d6a4f] dark:text-white hover:bg-[#2d6a4f] hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition-colors cursor-pointer"
        >
          {isDark ? '☀️' : '🌙'}
        </button>

        {/* Cart icon */}
        <Link to="/cart" className="relative flex items-center">
          <span className="text-xl">🛒</span>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-[#f5a623] text-white text-xs px-[6px] py-[2px] rounded-[10px] font-bold">
              {cartCount}
            </span>
          )}
        </Link>

        {/* Hamburger */}
        <div
          className="flex md:hidden flex-col cursor-pointer gap-[5px]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="w-[25px] h-[3px] bg-[#1b4332] dark:bg-white transition-all duration-300 block"></span>
          <span className="w-[25px] h-[3px] bg-[#1b4332] dark:bg-white transition-all duration-300 block"></span>
          <span className="w-[25px] h-[3px] bg-[#1b4332] dark:bg-white transition-all duration-300 block"></span>
        </div>
      </div>
    </nav>
  );
}
