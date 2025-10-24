// src/components/Header.js

import React, { useState, useEffect } from 'react';
import BookingModal from './BookingModal';
import LoginModal from './LoginModal';
import logo from '../assets/images/logo.png';

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const HamburgerIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.style.overflow = 'auto'; 
    };
  }, [isMobileMenuOpen]);

  const scrollToHero = () => {
    const heroSection = document.getElementById('home');
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = ['Home', 'About', 'Menu', 'Gallery', 'Team', 'Testimonials', 'Contact'];

  
  const headerBgClass = isMobileMenuOpen
    ? 'bg-transparent'
    : isScrolled
    ? 'bg-black shadow-lg'
    : 'bg-transparent';

  return (
    <>
      
      <header className={`fixed w-full z-50 transition-all duration-300 ${headerBgClass}`}>
        <div className="container px-6 py-3 mx-auto md:py-4">
          <div className="flex items-center justify-between">
            {/* Logo - Centered on mobile, left on desktop */}
            <div className="flex items-center justify-center flex-1 cursor-pointer md:flex-none md:justify-start" onClick={scrollToHero}>
              <img src={logo} alt="Vintage Logo" className="object-contain h-16 md:h-10" />
            </div>

            {/* Desktop Navigation */}
            <nav className="items-center hidden space-x-8 md:flex">
              {navItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="font-medium text-white transition-colors duration-300 hover:text-gold-500">
                  {item}
                </a>
              ))}
            </nav>

            {/* Desktop Buttons */}
            <div className="items-center hidden space-x-4 md:flex">
              <button onClick={() => setIsLoginOpen(true)} className="text-white transition-colors duration-300 hover:text-gold-500" aria-label="Login">
                <UserIcon />
              </button>
              <button onClick={() => setIsBookingOpen(true)} className="px-6 py-2 text-sm font-semibold text-white uppercase transition-all duration-300 border border-white hover:bg-gold-500 hover:border-gold-500 hover:text-white">
                Book Table
              </button>
            </div>

            {/* Mobile Menu Button - Right side */}
            <button className="z-50 text-white md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <CloseIcon /> : <HamburgerIcon />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu - Fullscreen overlay with higher z-index */}
      
      <div
        className={`fixed top-0 left-0 z-[60] h-screen w-full bg-black bg-opacity-95 backdrop-blur-sm md:hidden transition-transform duration-500 ease-in-out transform ${
          isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        {/* Close button at top right in mobile menu */}
        <div className="absolute top-4 right-4 z-[70]">
          <button 
            className="p-2 text-white" 
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <CloseIcon />
          </button>
        </div>

        {/* Increased top padding to push content below header */}
        <div className="flex flex-col items-center justify-center h-full px-6 pt-20 pb-6 space-y-5 text-center">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="py-2 text-xl font-semibold text-white transition-colors duration-300 hover:text-gold-500"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <div className="flex flex-col w-full max-w-xs pt-8 space-y-4 border-t border-gray-700">
            <button
              onClick={() => {
                setIsLoginOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="px-6 py-3 text-sm font-semibold text-white uppercase transition-all duration-300 border border-white hover:bg-gold-500 hover:border-gold-500 hover:text-white"
            >
              Log In
            </button>
            <button
              onClick={() => {
                setIsBookingOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="px-6 py-3 text-sm font-semibold text-white uppercase transition-all duration-300 border border-white hover:bg-gold-500 hover:border-gold-500 hover:text-white"
            >
              Book Table
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
};

export default Header;