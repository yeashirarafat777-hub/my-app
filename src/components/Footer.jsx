import React from 'react';
import AOS from 'aos';
import { useEffect } from 'react';

// Font Awesome থেকে আইকন ইম্পোর্ট করা হয়েছে
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  const quickLinks = ['Home', 'About', 'Menu', 'Gallery', 'Team', 'Testimonials', 'Contact'];

  return (
    <footer className="w-full text-white bg-black font-roboto">
      <div className="container px-4 py-8 mx-auto md:py-12">
        <div className="grid grid-cols-1 gap-8 text-center md:gap-12 md:grid-cols-3 md:text-left">
          
          {/* Left Side - Contact Info */}
          <div data-aos="fade-up">
            <h3 className="mb-4 text-xl font-bold text-yellow-500 md:text-2xl font-playfair">Contact Info</h3>
            <div className="space-y-3 text-gray-300 md:space-y-4">
              <p className="flex items-center justify-center md:justify-start">
                <span className="mr-3 text-yellow-500">📞</span>
                +111-222-333
              </p>
              <p className="flex items-center justify-center md:justify-start">
                <span className="mr-3 text-yellow-500">✉️</span>
                abc@gmail.com
              </p>
              <p className="flex items-center justify-center md:justify-start">
                <span className="mr-3 text-yellow-500">📍</span>
                Karachi, Pakistan
              </p>
            </div>
            <div className="flex justify-center mt-4 space-x-3 md:justify-start md:mt-6">
              <a href="#" className="flex items-center justify-center w-8 h-8 text-black transition-all duration-300 bg-white rounded-full md:w-10 md:h-10 hover:bg-yellow-500 hover:text-white">
                <FaFacebookF size={14} className="md:size-auto" />
              </a>
              <a href="#" className="flex items-center justify-center w-8 h-8 text-black transition-all duration-300 bg-white rounded-full md:w-10 md:h-10 hover:bg-yellow-500 hover:text-white">
                <FaTwitter size={14} className="md:size-auto" />
              </a>
              <a href="#" className="flex items-center justify-center w-8 h-8 text-black transition-all duration-300 bg-white rounded-full md:w-10 md:h-10 hover:bg-yellow-500 hover:text-white">
                <FaInstagram size={14} className="md:size-auto" />
              </a>
              <a href="#" className="flex items-center justify-center w-8 h-8 text-black transition-all duration-300 bg-white rounded-full md:w-10 md:h-10 hover:bg-yellow-500 hover:text-white">
                <FaLinkedinIn size={14} className="md:size-auto" />
              </a>
            </div>
          </div>

          {/* Middle - Opening Hours */}
          <div data-aos="fade-up" data-aos-delay="100">
            <h3 className="mb-4 text-xl font-bold text-yellow-500 md:text-2xl font-playfair">Opening Hours</h3>
            <div className="space-y-2 text-gray-300 md:space-y-3">
              <p className="flex flex-col items-center md:items-start">
                <span className="text-center md:text-left">Monday - Saturday</span>
                <span className="text-center md:text-left">10:00 am - 09:00 pm</span>
              </p>
            </div>
          </div>

          {/* Right Side - Quick Links */}
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="mb-4 text-xl font-bold text-yellow-500 md:text-2xl font-playfair">Quick Links</h3>
            <div className="space-y-2 md:space-y-3">
              {quickLinks.map((link, index) => (
                <a 
                  key={index}
                  href={`#${link.toLowerCase()}`}
                  className="block text-gray-300 transition-all duration-300 hover:text-yellow-500 group"
                >
                  <div className="flex items-center justify-center md:justify-start">
                    <span className="mr-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
                    {link}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="pt-4 mt-8 text-center text-gray-500 border-t border-gray-800 md:mt-12" data-aos="fade-up">
          <p className="text-sm">
            <span className="font-semibold text-yellow-500">WEB ZONE</span> 
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;