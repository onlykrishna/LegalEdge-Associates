import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';
import logoWhite from '../assets/logo-white.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Practice Areas', path: '/practice-areas' },
    { name: 'Attorneys', path: '/attorneys' },
    { name: 'Case Results', path: '/case-results' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isAdminOrClient = location.pathname.startsWith('/admin') || location.pathname.startsWith('/client');
  if (isAdminOrClient && location.pathname !== '/client/dashboard') {
     if (location.pathname.startsWith('/admin')) return null;
  }

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white shadow-xl py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3 group">
            <img 
              src={!scrolled && location.pathname === '/' ? logoWhite : logo} 
              alt="LegalEdge Associates" 
              className={`h-11 w-auto transition-all duration-500 rounded-sm ${!scrolled && location.pathname === '/' ? 'mix-blend-screen' : 'mix-blend-multiply'}`}
            />
            <div className="flex flex-col text-left">
              <span className={`text-xl font-bold font-serif leading-none tracking-tight transition-colors duration-500 ${scrolled || location.pathname !== '/' ? 'text-legal-gray-900' : 'text-white'}`}>
                LegalEdge
              </span>
              <span className={`text-[8px] font-sans font-bold uppercase tracking-[0.4em] transition-colors duration-500 ${scrolled || location.pathname !== '/' ? 'text-legal-navy' : 'text-legal-gray-300'}`}>
                Associates
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:text-legal-navy relative py-2 group ${
                  scrolled || location.pathname !== '/' ? 'text-legal-gray-600' : 'text-white/80'
                } ${location.pathname === link.path ? 'text-legal-navy !text-legal-navy' : ''}`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-legal-navy transition-all duration-300 group-hover:w-full ${location.pathname === link.path ? 'w-full' : ''}`}></span>
              </Link>
            ))}
            <Link 
              to="/client/login" 
              className={`text-[10px] font-bold uppercase tracking-[0.21em] transition-all duration-300 hover:text-legal-navy ${
                scrolled || location.pathname !== '/' ? 'text-legal-gray-600' : 'text-white/80'
              }`}
            >
              Client Login
            </Link>
            <Link 
              to="/contact" 
              className={`px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] rounded-sm transition-all duration-500 ${
                scrolled || location.pathname !== '/' 
                ? 'bg-legal-navy text-white hover:bg-legal-gray-900 shadow-md hover:shadow-lg' 
                : 'bg-white text-legal-gray-900 hover:bg-legal-gray-100'
              }`}
            >
              Consultation
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`focus:outline-none transition-colors duration-300 ${scrolled || location.pathname !== '/' ? 'text-legal-gray-800' : 'text-white'}`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
          <div className="md:hidden bg-white shadow-2xl border-t border-legal-gray-100 overflow-hidden py-6">
            <div className="flex flex-col space-y-1 px-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`py-4 text-xs font-bold uppercase tracking-[0.2em] border-b border-legal-gray-50 flex justify-between items-center ${
                    location.pathname === link.path ? 'text-legal-navy' : 'text-legal-gray-600'
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && <div className="h-1.5 w-1.5 bg-legal-navy rounded-full"></div>}
                </Link>
              ))}
              <Link 
                to="/contact" 
                onClick={() => setIsOpen(false)} 
                className="mt-6 bg-legal-navy text-white text-center py-4 text-xs font-bold uppercase tracking-[0.2em] rounded-sm"
              >
                Private Consultation
              </Link>
            </div>
          </div>
      )}
    </nav>
  );
};

export default Navbar;
