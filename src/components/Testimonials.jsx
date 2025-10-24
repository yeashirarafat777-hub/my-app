import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const leftImages = [
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/45.jpg",
];
const rightImages = [
  "https://randomuser.me/api/portraits/men/46.jpg",
  "https://randomuser.me/api/portraits/men/47.jpg",
];

const testimonials = [
  {
    percentage: "25%",
    title: "growth year-over-year",
    company: "FULLMOON RESTAURANT",
    quote: "FullMoon has completely transformed our dining experience with their exceptional service and delicious cuisine.",
    author: "Robert Wilson",
    position: "Regular Customer",
    image: "https://randomuser.me/api/portraits/men/49.jpg"
  },
  {
    percentage: "98%",
    title: "customer satisfaction",
    company: "HAPPY CUSTOMERS",
    quote: "The quality of food and the ambiance keeps us coming back every weekend. Truly outstanding!",
    author: "Lisa Martinez",
    position: "Food Blogger",
    image: "https://randomuser.me/api/portraits/women/50.jpg"
  },
  {
    percentage: "50+",
    title: "five-star reviews",
    company: "GOOGLE REVIEWS",
    quote: "From the moment you step in, you're treated like family. The attention to detail is remarkable.",
    author: "David Thompson",
    position: "Local Food Critic",
    image: "https://randomuser.me/api/portraits/men/51.jpg"
  }
];

const TestimonialSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // Auto-play testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => 
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const current = testimonials[currentTestimonial];

  return (
    <section id="testimonials" className="py-12 bg-white md:py-16">
      <div className="container px-4 mx-auto sm:px-6">
        
        {/* Header - Same as About Section */}
        <div className="mb-8 text-center md:mb-12" data-aos="fade-down" data-aos-duration="800">
          <h2 className="mb-2 text-4xl text-yellow-600 md:text-5xl font-cursive">
            Customer Testimonials
          </h2>
        </div>

        {/* Main Testimonial Banner with Auto-play */}
        <div className="flex flex-col items-center justify-center max-w-5xl gap-4 mx-auto mb-8 md:flex-row md:gap-6">
          {/* Left Images */}
          <div className="flex flex-row gap-3 md:flex-col">
            {leftImages.map((img, i) => (
              <img
                key={i}
                src={img}
                alt="Customer"
                className="object-cover w-16 h-20 transition-all duration-300 md:w-20 md:h-28 rounded-xl grayscale hover:grayscale-0"
                data-aos="fade-right"
                data-aos-delay={i * 100}
              />
            ))}
          </div>

          {/* Main Testimonial Card - Auto-changing */}
          <div
            className="flex flex-col items-center flex-1 gap-6 px-6 py-6 bg-yellow-100 shadow-lg rounded-xl md:flex-row md:py-8"
            data-aos="zoom-in"
            data-aos-duration="1000"
          >
            {/* Left: Percentage */}
            <div className="flex-1 text-center md:text-left">
              <div className="mb-2 text-3xl font-extrabold text-gray-900 md:text-4xl">
                {current.percentage}
              </div>
              <div className="mb-2 text-sm font-semibold text-gray-700 md:text-lg">
                {current.title}
              </div>
              <div className="text-xs tracking-wider text-gray-500 uppercase">
                {current.company}
              </div>
            </div>
            
            {/* Center: Quote */}
            <div className="flex-[2] text-center md:text-left">
              <div className="mb-3 text-sm text-gray-700 md:text-base">
                "{current.quote}"
              </div>
              <div className="text-xs font-semibold text-gray-600 md:text-sm">
                {current.author}, <span className="font-normal">{current.position}</span>
              </div>
            </div>
            
            {/* Right: Color Photo */}
            <div className="flex justify-center flex-1 md:justify-end">
              <img
                src={current.image}
                alt={current.author}
                className="object-cover w-16 h-20 shadow-md md:w-24 md:h-28 rounded-xl"
              />
            </div>
          </div>

          {/* Right Images */}
          <div className="flex flex-row gap-3 md:flex-col">
            {rightImages.map((img, i) => (
              <img
                key={i}
                src={img}
                alt="Customer"
                className="object-cover w-16 h-20 transition-all duration-300 md:w-20 md:h-28 rounded-xl grayscale hover:grayscale-0"
                data-aos="fade-left"
                data-aos-delay={i * 100}
              />
            ))}
          </div>
        </div>

        {/* Testimonial Indicators */}
        <div className="flex justify-center gap-2 mb-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentTestimonial ? 'bg-yellow-600 scale-125' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Centered Button Only */}
        <div className="flex justify-center" data-aos="fade-up">
          <a
            href="#"
            className="inline-flex items-center px-6 py-3 text-sm font-semibold text-white transition-all duration-300 bg-black rounded-full shadow-md hover:bg-gray-800 hover:scale-105"
          >
            See all Google Reviews <ArrowRight className="w-4 h-4 ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;