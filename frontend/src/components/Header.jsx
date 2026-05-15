import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-serif font-bold tracking-widest text-gray-900">
          LUMIÈRE
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="/#features" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Features</a>
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Collections</a>
          {user && (
            <Link to="/profile" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">My Profile</Link>
          )}
        </nav>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-900">Hi, {user.full_name?.split(' ')[0]}</span>
              <button onClick={handleLogout} className="px-5 py-2.5 bg-gray-100 text-gray-900 border border-gray-200 text-sm font-medium rounded-full hover:bg-gray-200 transition-all">
                Log Out
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors">Log In</Link>
              <Link to="/register" className="px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-all hover:shadow-lg transform hover:-translate-y-0.5">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-gray-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-6 px-6 flex flex-col space-y-4 border-t border-gray-100">
          <a href="/#features" className="text-gray-600 hover:text-gray-900" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Collections</a>
          {user && <Link to="/profile" className="text-gray-600 hover:text-gray-900" onClick={() => setMobileMenuOpen(false)}>My Profile</Link>}
          <div className="h-px bg-gray-100 w-full my-2"></div>
          
          {user ? (
            <>
              <span className="text-gray-900 font-medium">Hi, {user.full_name}</span>
              <button onClick={handleLogout} className="text-left py-3 text-red-600 font-medium">Log Out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-900 font-medium" onClick={() => setMobileMenuOpen(false)}>Log In</Link>
              <Link to="/register" className="text-center py-3 bg-gray-900 text-white rounded-full font-medium" onClick={() => setMobileMenuOpen(false)}>Sign Up</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
