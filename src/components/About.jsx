import React from 'react';
import { Award, Building2, Users } from 'lucide-react'; 
// Ensure you have lucide-react installed or use simple SVGs/emojis if not

const features = [
  { number: '10+', label: 'Awards', icon: Award },
  { number: '5+', label: 'Branches', icon: Building2 },
  { number: '50+', label: 'Staff', icon: Users }
];

// Helper component for the custom Menu Button
const OurMenuButton = () => (
    <a 
      href="#menu"
      // Button styling: Bordered, Rounded-full, Orange Text. Uses group for hover effects.
      className="relative inline-block px-8 py-3 overflow-hidden transition-all duration-300 border border-yellow-300 text-yellow-6300 group hover:bg-gold-500 hover:text-black"
    >
      <span className="relative z-10 text-sm font-semibold tracking-wider uppercase transition-colors duration-300">
        Our Menu
      </span>
      
      
    </a>
);

// Helper component for the image block on the left
const LeftImageBlock = () => (
    <div 
      data-aos="fade-right" 
      data-aos-duration="1000"
      className="relative h-96 md:h-[550px] w-full bg-cover bg-center rounded-lg shadow-xl"
      // Using an inline style for the background image, matching the vibe of the reference
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80)',
        backgroundPosition: '50% 30%', // Adjusting focus slightly
      }}
    >
      {/* Overlay Text: Cursive and Centered */}
      <div className="absolute inset-0 flex items-center justify-center bg-black rounded-lg bg-opacity-10">
        <p className="p-4 text-xl text-white md:text-3xl font-cursive">
          10+ Years Experience
        </p>
      </div>
    </div>
);


const About = () => {
  return (
    <section id="about" className="w-full py-16 bg-white md:py-24">
      <div className="container px-6 mx-auto">
        
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          
          {/* Column 1: Image Block */}
          <LeftImageBlock />

          {/* Column 2: Content and Features */}
          <div data-aos="fade-left" data-aos-duration="1000" className="w-full">
            
            {/* Heading - Added mt-4 to move it slightly downward */}
            <h2 className="mt-4 mb-6 text-4xl text-yellow-600 md:text-5xl font-cursive">
              Welcome To FullMoon
            </h2>
            
            {/* Paragraphs */}
            <p className="mb-4 leading-relaxed text-gray-700">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius, odio a expedita facilis exercitationem quibusdam cumque explicabo aspernatur maiores voluptas neque enim iusto voluptatum id veritatis accusamus deserunt deleniti nisi.
            </p>
            <p className="mb-8 leading-relaxed text-gray-700">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius, odio a expedita facilis exercitationem quibusdam cumque.
            </p>

            {/* "Our Menu" Button - Further reduced margin-bottom from mb-8 to mb-6 */}
            <div className="mb-6">
              <OurMenuButton />
            </div>

            {/* Features Grid: Three bordered boxes */}
            <div className="grid grid-cols-3 gap-4 pt-4 md:gap-6">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  data-aos="fade-up" 
                  data-aos-delay={100 * index}
                  // Styling for the black border box (border-black)
                  className="p-4 text-center transition-shadow duration-300 border border-gray-900 md:p-6 hover:shadow-xl"
                >
                  <feature.icon 
                    className="w-8 h-8 mx-auto mb-2 text-yellow-600" // Icon styled gold/orange
                    strokeWidth={1.5}
                  />
                  <div className="mb-1 text-xl font-bold text-black md:text-2xl">{feature.number}</div>
                  <div className="text-sm text-gray-700 md:text-base">{feature.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;