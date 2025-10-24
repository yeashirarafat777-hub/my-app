import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import AOS from 'aos';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import SpecialDeals from './components/SpecialDeals';
import OurMenu from './components/OurMenu';
import OurGallery from './components/OurGallery';
import OurTeam from './components/OurTeam';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const lenisRef = useRef();

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Initialize AOS
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      mirror: false,
      offset: 100
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="w-full min-h-screen overflow-x-hidden App">
      <Header />
      <main className="w-full">
        <Hero />
        <About />
        <SpecialDeals />
        <OurMenu />
        <OurGallery />
        <OurTeam />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;