// src/components/LoginModal.js

import React, { useState } from 'react';

const GoogleIcon = () => (
    <svg className="w-5 h-5 mr-3" viewBox="0 0 48 48">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.82l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
      <path fill="none" d="M0 0h48v48H0z"></path>
    </svg>
);

const AppleIcon = () => (
    <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.68,16.88a4.57,4.57,0,0,1-2.14-3.85,4.36,4.36,0,0,1,2.68-4,4.57,4.57,0,0,0-3.48-2,4.5,4.5,0,0,0-4.23,2.67,4.28,4.28,0,0,0-3.88-2.67C5.87,7,3,9.54,3,12.82A6.16,6.16,0,0,0,5.36,18,6.16,6.16,0,0,0,11,20.43c0.11,0,.21,0,.32,0a4.54,4.54,0,0,0,3.7-1.92,4.86,4.86,0,0,0,.15-6.38Z" />
        <path d="M15.42,5.81a4.26,4.26,0,0,0-2.47-1.63,4.32,4.32,0,0,1-1.65,2.44,4.26,4.26,0,0,1,2.47,1.63,4.3,4.3,0,0,1,1.65-2.44Z" />
    </svg>
);
  
const FacebookIcon = () => (
    <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22.258,12.164c0-5.637-4.565-10.202-10.202-10.202S1.854,6.527,1.854,12.164c0,5.08,3.693,9.293,8.496,10.08v-7.149H7.493v-2.93h2.857V9.96c0-2.831,1.696-4.397,4.268-4.397c1.223,0,2.275,0.091,2.58,0.131v2.617h-1.549c-1.373,0-1.64,0.652-1.64,1.61v2.113h2.92l-0.38,2.93h-2.54v7.149C18.565,21.457,22.258,17.244,22.258,12.164z"></path>
    </svg>
);

const LoginModal = ({ isOpen, onClose }) => {
  const [isSigningUp, setIsSigningUp] = useState(false);

  if (!isOpen) return null;

  const handleToggleForm = (e) => {
    e.preventDefault();
    setIsSigningUp(!isSigningUp);
  };

  return (
    <>
      {/* Backdrop Blur Effect */}
      <div 
        className={`fixed inset-0 z-[55] backdrop-blur-sm bg-black bg-opacity-50 transition-all duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div
        className={`fixed inset-0 z-[60] flex items-center justify-center transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      >
        <div
          className={`bg-white rounded-lg shadow-xl w-full max-w-sm p-6 m-4 relative transform transition-all duration-300 ${
            isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={onClose} className="absolute text-gray-400 transition-colors top-4 right-4 hover:text-gray-800">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {isSigningUp ? (
            // Sign Up Form
            <>
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800">Create Account</h2>
                <p className="mt-2 text-sm text-gray-500">Get started with a new account</p>
              </div>
              <form className="mt-8 space-y-4">
                <input type="text" placeholder="Full Name" required className="w-full px-3 py-2 text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black" />
                <input type="email" placeholder="Email*" required className="w-full px-3 py-2 text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black" />
                <input type="password" placeholder="Password*" required className="w-full px-3 py-2 text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black" />
                <button type="submit" className="w-full py-3 font-semibold text-white transition-colors bg-black rounded-md hover:bg-gray-800">
                  Sign Up
                </button>
                <div className="pt-2 text-sm text-center text-gray-500">
                  Already have an account?{' '}
                  <button type="button" onClick={handleToggleForm} className="font-medium text-gold-500 hover:text-black hover:underline">
                    Log In
                  </button>
                </div>
              </form>
            </>
          ) : (
            // Log In Form
            <>
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800">Log In</h2>
                <p className="mt-2 text-sm text-gray-500">Welcome back!</p>
              </div>
              
              <form className="mt-5 space-y-3">
                <input type="email" placeholder="Email*" required className="w-full px-3 py-2 text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black" />
                <input type="password" placeholder="Password*" required className="w-full px-3 py-2 text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black" />
                <div className="text-sm text-right">
                  <a href="#" className="font-medium text-gray-600 hover:text-black">
                    Forgot password?
                  </a>
                </div>
                <button type="submit" className="w-full py-2.5 font-semibold text-white transition-colors bg-black rounded-md hover:bg-gray-800">
                  Log In
                </button>
              </form>
              
              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-xs text-gray-400">OR</span>
                <div className="flex-grow border-t border-gray-300"></div>
              </div>

              <div className="space-y-2">
                <button type="button" className="flex items-center justify-center w-full py-2.5 font-semibold text-gray-700 transition-colors bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                  <GoogleIcon /> Continue with Google
                </button>
                
                <button type="button" className="flex items-center justify-center w-full py-2.5 font-semibold text-white transition-colors bg-[#1877F2] text-white border-transparent rounded-md hover:bg-[#166eeb]">
                  <FacebookIcon /> Continue with Facebook
                </button>
              </div>
              
              <div className="mt-3 text-sm text-center text-gray-500">
                Don't have an account?{' '}
                <button type="button" onClick={handleToggleForm} className="font-medium text-gray-700 hover:text-black hover:underline">
                  Sign Up
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default LoginModal;