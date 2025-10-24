// src/components/BookingModal.js

import React from 'react';

const BookingModal = ({ isOpen, onClose }) => {
  // If the modal is not open, render nothing
  if (!isOpen) {
    return null;
  }

  return (
    // The Modal Root - handles the backdrop and closing on outside click
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent bg-opacity-70 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* The Modal Content - smaller size with max-w-md and reduced padding */}
      <div
        className="relative w-full max-w-md p-6 transition-all duration-300 ease-in-out transform bg-white rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button (X) */}
        <button
          onClick={onClose}
          className="absolute text-gray-500 transition-colors top-3 right-3 hover:text-gray-800"
          aria-label="Close booking form"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Form Header - smaller text */}
        <h2 className="mb-4 text-2xl font-bold text-center text-black-500">
          BOOK YOUR TABLE
        </h2>

        {/* Booking Form */}
        <form>
          <div className="grid grid-cols-1 gap-3 mb-3">
            <input
              type="text"
              placeholder="Name"
              className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
            <input
              type="tel"
              placeholder="Number"
              className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
            <input
              type="text"
              placeholder="dd/mm/yyyy"
              className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
            <input
              type="text"
              placeholder="--:-- --"
              className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
            <input
              type="number"
              placeholder="Guests"
              className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
          </div>
          <textarea
            placeholder="Message"
            rows="3"
            className="w-full p-2 mb-4 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold-500"
          ></textarea>
          <div className="text-center">
            <button
              type="submit"
              className="w-full px-8 py-2 text-xs font-bold text-white uppercase transition-all duration-300 transform bg-black rounded-full hover:bg-gold-600 hover:scale-105"
            >
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;