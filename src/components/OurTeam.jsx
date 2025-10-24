import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const TeamMemberCard = ({ member, index }) => {
    // Social media links (placeholders)
    const socials = [
        { Icon: Facebook, color: 'text-white border-white bg-transparent hover:bg-white hover:text-gray-900', link: '#' },
        { Icon: Instagram, color: 'text-white border-white bg-transparent hover:bg-white hover:text-gray-900', link: '#' },
        // The third icon is yellow with an 'X' (Twitter/X icon)
        { Icon: Twitter, color: 'bg-yellow-600 text-white hover:bg-yellow-700', link: '#' },
        { Icon: Linkedin, color: 'text-white border-white bg-transparent hover:bg-white hover:text-gray-900', link: '#' },
    ];

    return (
        <div 
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay={index * 150}
            // Card container style: White background, no initial shadow/transform, slight bottom border.
            className="text-center bg-white border-b-2 border-yellow-600 group"
        >
            {/* Image Area with Overlay */}
            <div className="relative w-full overflow-hidden h-80">
                <img 
                    src={member.image} 
                    alt={member.name}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Custom Overlay (Down-to-Up Slide Effect) */}
                {/* The overlay starts fully transparent (translate-y-full) and slides up to cover (translate-y-0) */}
                <div 
                    className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-in-out transform translate-y-full bg-black bg-opacity-80 group-hover:translate-y-0"
                >
                    {/* Social Icons Container */}
                    <div className="flex space-x-3">
                        {socials.map((social, idx) => (
                            <a 
                                key={idx} 
                                href={social.link} 
                                target="_blank"
                                className={`w-10 h-10 flex items-center justify-center rounded-full border 
                                            transition-all duration-300 ${social.color}`}
                            >
                                <social.Icon className="w-5 h-5" strokeWidth={2} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content Area (Below Image) */}
            <div className="px-4 py-6">
                {/* Name */}
                <h3 className="mb-1 text-xl font-bold text-gray-900 md:text-2xl">
                    {member.name}
                </h3>
                {/* Position/Title: Gold/Orange text with subtle styling */}
                <p className="text-sm font-semibold tracking-wider text-yellow-600 uppercase">
                    {member.position}
                </p>
            </div>
        </div>
    );
};


const OurTeam = () => {
  const teamMembers = [
    {
      name: 'Albert Ward',
      position: 'Founder/CEO',
      image: 'https://i.pinimg.com/1200x/54/5a/8a/545a8acdfaec7096ce856559bbcd0580.jpg'
    },
    {
      name: 'John Brown',
      position: 'Head Chef',
      image: 'https://i.pinimg.com/1200x/d7/03/1a/d7031a71496d5637c979cd7741866985.jpg'
    },
    {
      name: 'Tom Richardson',
      position: 'Chef',
      image: 'https://i.pinimg.com/736x/a7/8f/1b/a78f1bf5c35cf95d1c59ff836f1f735b.jpg'
    },
    {
      name: 'Jack Brown',
      position: 'Sous Chef',
      image: 'https://i.pinimg.com/736x/05/82/89/0582896c0bcd575fbf5bb152ce0e29b9.jpg'
    }
  ];

  return (
    <section id="team" className="py-12 overflow-hidden md:py-16 bg-gray-50">
      <div className="container px-4 mx-auto sm:px-6">
        
        {/* Header - Same as About Section */}
        <div className="mb-8 text-center md:mb-12" data-aos="fade-down" data-aos-duration="800">
            <h2 className="mb-2 text-4xl text-yellow-600 md:text-5xl font-cursive">
                Our Team
            </h2>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {teamMembers.map((member, index) => (
            <TeamMemberCard key={index} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurTeam;