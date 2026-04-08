import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on Escape key & lock body scroll
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    if (isMenuOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Loan Services', path: '/loans' },
    { label: 'Eligibility', path: '/eligibility' },
    { label: 'Process', path: '/process' },
    { label: 'Calculator', path: '/calculator' },
    { label: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100/50 fixed w-full top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 md:h-24">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative transform group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/EduLoanLogo.jpeg"
                  alt="EduLoanLogo"
                  className="w-12 h-12 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col leading-tight pl-3">
                <span className="text-[20px] md:text-[22px] font-black text-brand-primary tracking-tighter uppercase leading-none mb-1">
                  GK <span className="text-brand-dark font-black">Education</span>
                </span>
                <span className="text-[9px] md:text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-0.5">
                  Financing Your Future
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-7">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={`group relative font-bold text-[13px] xl:text-[14px] uppercase tracking-wide transition-colors duration-300 ${isActive(item.path) ? 'text-brand-primary' : 'text-gray-500 hover:text-brand-primary'
                  }`}
              >
                {item.label}
                <span className={`absolute -bottom-1.5 left-0 h-[3px] bg-brand-primary rounded-full transition-all duration-300 ${isActive(item.path) ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
              </Link>
            ))}
            <Link to="/contact" className="bg-brand-primary text-white border-2 border-brand-primary px-5 xl:px-7 py-3 rounded-full font-bold shadow-[0_8px_20px_-6px_rgba(184,134,11,0.5)] hover:shadow-[0_12px_25px_-6px_rgba(184,134,11,0.6)] transform hover:-translate-y-1 transition-all duration-300 active:scale-95 flex items-center gap-2 uppercase tracking-wide text-[13px] xl:text-sm">
              Apply Now
              <svg className="w-4 h-4 drop-shadow-sm" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-500 hover:text-brand-primary focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-accent p-2 rounded-md"
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`lg:hidden ${isMenuOpen ? 'block' : 'hidden'} bg-white border-t border-gray-100 shadow-2xl absolute w-full`}>
        <div className="px-5 pt-4 pb-8 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`block px-4 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wide transition-all duration-200 ${isActive(item.path)
                ? 'text-brand-primary bg-brand-primary/5'
                : 'text-gray-600 hover:text-brand-primary hover:bg-brand-primary/5'
                }`}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-6 px-4">
            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="w-full bg-brand-primary text-white px-6 py-4 rounded-xl font-bold text-center shadow-[0_10px_20px_-5px_rgba(184,134,11,0.4)] active:scale-95 transition-all hover:-translate-y-1 flex justify-center items-center gap-3 uppercase tracking-widest">
              Apply Now <svg className="w-5 h-5 drop-shadow-sm" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
