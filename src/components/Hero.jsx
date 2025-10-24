import React from 'react';

const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative flex items-center justify-center w-full h-screen bg-center bg-no-repeat bg-cover bg-hero-pattern"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      
      {/* Content Container */}
      <div 
        className="container relative z-10 max-w-5xl px-4 pt-24 mx-auto text-center text-white md:pt-32" 
        data-aos="fade-up"
      >
        
        {/* Heading: Image-like styling */}
        <div className="mb-6">
          <h1 className="text-4xl italic tracking-wider text-yellow-700 leading-itight font-script md:text-5xl lg:text-6xl">
            Taste the Flavor, Feel the
          </h1>
          <h3 className="text-2xl italic tracking-wider text-yellow-500 md:text-6xl lg:text-7xl font-script ">
            Tradition
          </h3>
        </div>
        
        {/* Subtitle */}
        <p className="max-w-3xl px-4 mx-auto mb-10 text-lg font-thin leading-relaxed md:text-xl lg:text-2xl">
          We Provide You With The Best Of The Delicious Material For You To Achieve The Pure Satisfaction. Now Let's Start!
        </p>

        {/* Custom "Our Menu" Button */}
        <a 
          href="#menu"
          className="relative inline-flex items-center justify-center px-8 py-3 overflow-hidden text-white transition-colors duration-300 border border-yellow-500 rounded-md group"
        >
          {/* Fill Layer: Bottom-up hover animation */}
          <span 
            className="absolute inset-0 transition-transform duration-500 ease-in-out origin-bottom transform scale-y-0 bg-yellow-500 group-hover:scale-y-100"
          ></span>
          
          {/* Text Layer */}
          <span className="relative z-10 font-mono text-sm font-semibold tracking-wider uppercase transition-colors duration-300 md:text-base group-hover:text-black">
            Our Menu
          </span>
        </a>
        
      </div>
    </section>
  );
};

export default Hero;