import React from 'react';

// Data updated with proper food images from Google/Unsplash
const menuItems = [
  {
    id: 1,
    name: 'Zinger Burgers Deal',
    description: 'Lorem Ipsum Dolor Sit Amet Consectetur Adipisicing Elit.',
    price: '$30',
    image: 'https://i.pinimg.com/1200x/b3/fb/86/b3fb863ba91531b7717ace5f67c004ed.jpg'
  },
  {
    id: 2,
    name: 'Special Pizza Deal',
    description: 'Lorem Ipsum Dolor Sit Amet Consectetur Adipisicing Elit.',
    price: '$35',
    image: 'https://i.pinimg.com/1200x/13/83/41/138341f8c3db0f8129cc0baf6871e843.jpg'
  },
  {
    id: 3,
    name: 'Cheese Burger Deal',
    description: 'Lorem Ipsum Dolor Sit Amet Consectetur Adipisicing Elit.',
    price: '$25',
    image: 'https://i.pinimg.com/736x/73/a5/d7/73a5d79799e91f4982b11993a621be16.jpg'
  },
  {
    id: 4,
    name: 'Special Soup Deal',
    description: 'Lorem Ipsum Dolor Sit Amet Consectetur Adipisicing Elit.',
    price: '$25',
    image: 'https://i.pinimg.com/1200x/3b/39/f4/3b39f4444dadb4fcf8ecd9e163c261c1.jpg'
  },
  {
    id: 5,
    name: 'Lunch Special',
    description: 'Lorem Ipsum Dolor Sit Amet Consectetur Adipisicing Elit.',
    price: '$35',
    image: 'https://i.pinimg.com/736x/29/63/23/296323073a756895a4ff6bdff561c0e7.jpg'
  },
  {
    id: 6,
    name: 'Dessert Special',
    description: 'Lorem Ipsum Dolor Sit Amet Consectetur Adipisicing Elit.',
    price: '$25',
    image: 'https://i.pinimg.com/1200x/ae/46/21/ae46211511cf609de532451daab76038.jpg'
  },
];

const SpecialsDeals = () => {
  return (
    <section id="menu" className="w-full py-16 overflow-hidden bg-white md:py-24">
      <div className="container px-6 mx-auto">
        
        {/* Section Header: Updated to match About section size and font */}
        <div className="mb-16 text-center" data-aos="fade-down" data-aos-duration="1000">
          <h2 className="mb-2 text-4xl text-yellow-600 md:text-5xl font-cursive">
            Special Deals
          </h2>
        </div>

        {/* Menu Items Grid: 3 columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10 md:gap-x-10">
          {menuItems.map((item, index) => (
            <div 
              key={item.id}
              className="flex items-start space-x-4"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              {/* 1. Image Thumbnail */}
              <div className="flex-shrink-0 w-24 h-24 overflow-hidden rounded-lg shadow-md">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="object-cover w-full h-full"
                />
              </div>

              {/* 2. Content Area */}
              <div className="flex-grow">
                {/* Title and Price Row */}
                <div className="flex items-end justify-between mb-1">
                  
                  {/* Title */}
                  <h3 className="pr-2 text-lg font-bold leading-none text-yellow-600">
                    {item.name}
                  </h3>
                  
                  {/* Price */}
                  <span className="pl-2 text-lg font-medium leading-none text-gray-900">
                    {item.price}
                  </span>
                </div>

                {/* Dotted Line Separator */}
                <div className="w-full mb-2 border-b-2 border-gray-300 border-dashed"></div>

                {/* Description */}
                <p className="text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialsDeals;