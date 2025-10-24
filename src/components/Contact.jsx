import React, { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import ReCAPTCHA from "react-google-recaptcha";
import Lenis from "@studio-freight/lenis";

const Contact = () => {
  const recaptchaRef = useRef();
  const [captcha, setCaptcha] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    // Lenis smooth scroll
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <section id="contact" className="py-12 bg-white md:py-16">
      <div className="container px-4 mx-auto sm:px-6">
        {/* Heading - Same as About section */}
        <div className="mb-8 text-center md:mb-12" data-aos="fade-down" data-aos-duration="800">
          <h2 className="mb-2 text-4xl text-yellow-600 md:text-5xl font-cursive">
            Contact Us
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 md:gap-12">
          {/* Left: Contact Info */}
          <div className="space-y-6" data-aos="fade-right" data-aos-duration="800">
            <div className="flex items-center gap-4">
              <span className="text-2xl text-yellow-600">
                {/* Restaurant Icon */}
                <svg width="24" height="24" fill="none" stroke="currentColor"><path d="M3 7v10c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M16 3H8a2 2 0 0 0-2 2v0a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v0a2 2 0 0 0-2-2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <span className="text-lg font-medium text-gray-800">FullMoon Restaurant</span>
            </div>
            <div className="flex items-start gap-4">
              <span className="mt-1 text-2xl text-yellow-600">
                {/* Location Icon */}
                <svg width="24" height="24" fill="none" stroke="currentColor"><path d="M17.657 16.657L13.414 12.414a2 2 0 0 0-2.828 0l-4.243 4.243a8 8 0 1 1 11.314 0z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="8" r="4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <span className="text-base leading-relaxed text-gray-700">
                123 Restaurant Street, Karachi, Pakistan
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-2xl text-yellow-600">
                {/* Phone Icon */}
                <svg width="24" height="24" fill="none" stroke="currentColor"><path d="M22 16.92V19a2 2 0 0 1-2.18 2A19.72 19.72 0 0 1 3 5.18 2 2 0 0 1 5 3h2.09a2 2 0 0 1 2 1.72c.13 1.05.37 2.07.72 3.05a2 2 0 0 1-.45 2.11l-.27.27a16 16 0 0 0 6.29 6.29l.27-.27a2 2 0 0 1 2.11-.45c.98.35 2 .59 3.05.72A2 2 0 0 1 22 16.92z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <span className="text-base text-gray-700">+92 300 1234567</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-2xl text-yellow-600">
                {/* Email Icon */}
                <svg width="24" height="24" fill="none" stroke="currentColor"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><polyline points="22,6 12,13 2,6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <span className="text-base text-gray-700">info@fullmoon.com</span>
            </div>
          </div>

          {/* Right: Form - Reduced height */}
          <form
            className="p-6 space-y-4 border border-gray-200 bg-gray-50"
            data-aos="fade-left" 
            data-aos-duration="800"
            onSubmit={e => {
              e.preventDefault();
              // handle submit
            }}
          >
            <input
              type="text"
              placeholder="Name"
              className="w-full px-4 py-3 text-gray-700 transition-all duration-300 bg-white border border-gray-300 focus:outline-none focus:border-yellow-600"
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 text-gray-700 transition-all duration-300 bg-white border border-gray-300 focus:outline-none focus:border-yellow-600"
              required
            />
            <textarea
              placeholder="Your message"
              rows={4}
              className="w-full px-4 py-3 text-gray-700 transition-all duration-300 bg-white border border-gray-300 resize-none focus:outline-none focus:border-yellow-600"
              required
            />
            <div className="flex justify-center pt-2">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI" // Google demo key
                onChange={setCaptcha}
                className="my-2 transform scale-90 md:scale-100"
              />
            </div>
            <button
              type="submit"
              className={`w-full px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 shadow-md ${
                captcha
                  ? 'bg-yellow-600 text-black hover:bg-yellow-700'
                  : 'bg-gray-900 text-white hover:bg-yellow-600 hover:text-black'
              }`}
              disabled={!captcha}
            >
              SUBMIT
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;