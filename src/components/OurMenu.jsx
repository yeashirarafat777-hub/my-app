import React, { useState } from 'react';

// High-quality food images from Unsplash - All categories filled with proper images
const images = {
  starters: [
    'https://i.pinimg.com/1200x/1a/59/f0/1a59f0e988c227075ce7a6e261f9f362.jpg', // Tomato Soup
    'https://i.pinimg.com/1200x/d3/e5/59/d3e559adaf58642295d75116e299b0f5.jpg', // Chicken Soup
    'https://i.pinimg.com/736x/98/99/b8/9899b828a56959367e668e9a307e570c.jpg', // Hot & Sour Soup
    'https://i.pinimg.com/1200x/6a/9d/e8/6a9de8a62d6212aa7181eab3a216d4c1.jpg', // Spring Roll
    'https://i.pinimg.com/1200x/e8/f6/20/e8f620babd6a92bbc9724dbb59444fec.jpg', // Cheese Stick
    'https://i.pinimg.com/1200x/1f/54/f6/1f54f6c967c5bf4c0014b519a29c26c0.jpg', // Chicken Wings
    'https://i.pinimg.com/736x/fb/82/b2/fb82b2a2828a85a933bc3427c7054f18.jpg', // Garlic Bread
    'https://i.pinimg.com/1200x/c7/3d/2c/c73d2c62f15cdcbc0230c7115a08e41d.jpg', // Bruschetta
    'https://i.pinimg.com/1200x/b8/30/1b/b8301bbaa4edba2612cb3e9edcef6450.jpg'  // Calamari
  ],
  salads: [
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2FsYWR8ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60', // Caesar Salad
    'https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2FsYWR8ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60', // Greek Salad
    'https://i.pinimg.com/1200x/31/52/ff/3152ffcaea2d4a3f468fe3010bc9f138.jpg', // Garden Fresh
    'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2FsYWR8ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60', // Caprese
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2FsYWR8ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60', // Spinach Salad
    'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNhbGFkfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60', // Quinoa Bowl
    'https://images.unsplash.com/photo-1551248429-40975aa4de74?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNhbGFkfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60', // Asian Salad
    'https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGZydWl0JTIwc2FsYWR8ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60', // Fruit Salad
    'https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHNhbGFkfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60'  // Cobb Salad
  ],
  mainCourse: [
    'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JpbGxlZCUyMHNhbG1vbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60', // Grilled Salmon
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVlZiUyMHN0ZWFrfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60', // Beef Steak
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hpY2tlbiUyMHBhcm1lc2FufGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60', // Chicken Parmesan
    'https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmVnZXRhYmxlJTIwcGFzdGF8ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60', // Vegetable Pasta
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmJxJTIwcmlic3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60', // BBQ Ribs
    'https://images.unsplash.com/photo-1579208575657-c595a05383b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZmlzaCUyMGFuZCUyMGNoaXBzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60', // Fish & Chips
    'https://i.pinimg.com/1200x/c1/12/c3/c112c3a0bf0af9a5ef8d8f42a548e800.jpg', // Mushroom Risotto
    'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFtYiUyMGNob3BzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60', // Lamb Chops
    'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmVnZXRhYmxlJTIwY3Vycnl8ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60'  // Vegetable Curry
  ],
  desserts: [
    'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hvY29sYXRlJTIwY2FrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60', // Chocolate Cake
    'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hlZXNlY2FrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60', // Cheesecake
    'https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aWNlJTIwY3JlYW18ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60', // Ice Cream
    'https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZGVzc2VydHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60', // Fruit Tart
    'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGlyYW1pc3V8ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60', // Tiramisu
    'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZGVzc2VydHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60', // Panna Cotta
    'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnJvd25pZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60', // Brownie
    'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGRlc3NlcnR8ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60', // Creme Brulee
    'https://i.pinimg.com/736x/2f/d0/f3/2fd0f33147eb385be7f74bf26d7de38e.jpg'  // Apple Pie
  ],
  drinks: [
    'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZnJlc2glMjBqdWljZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60', // Fresh Juice
    'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29ja3RhaWx8ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60', // Special Cocktail
    'https://images.unsplash.com/photo-1560512823-829485b8bf24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aWNlZCUyMHRlYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60', // Iced Tea
    'https://i.pinimg.com/1200x/ef/e8/aa/efe8aa59ea71bbc8fd8b57c01215fd31.jpg', // Smoothie
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29mZmVlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60', // Coffee
    'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWlsa3NoYWtlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60', // Milkshake
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZHJpbmtzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60', // Mocktail
    'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGVtb25hZGV8ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60', // Lemonade
    'https://images.unsplash.com/photo-1549888834-3ec93abae044?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZHJpbmtzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60'  // Soda
  ]
};

const createMenuData = (category, count) => {
    const baseItems = {
        starters: (i) => ({ 
            name: ['Tomato Soup', 'Chicken Soup', 'Hot & Sour Soup', 'Spring Roll', 'Cheese Stick', 'Chicken Wings', 'Garlic Bread', 'Bruschetta', 'Calamari'][i],
            price: `$${5 + (i % 3)}`, 
            description: 'Classic recipe, light and delicious.' 
        }),
        salads: (i) => ({ 
            name: ['Caesar Salad', 'Greek Salad', 'Garden Fresh', 'Caprese', 'Spinach Salad', 'Quinoa Bowl', 'Asian Salad', 'Fruit Salad', 'Cobb Salad'][i],
            price: `$${8 + (i % 3)}`, 
            description: 'Fresh greens and seasonal ingredients.' 
        }),
        mainCourse: (i) => ({ 
            name: ['Grilled Salmon', 'Beef Steak', 'Chicken Parmesan', 'Vegetable Pasta', 'BBQ Ribs', 'Fish & Chips', 'Mushroom Risotto', 'Lamb Chops', 'Vegetable Curry'][i],
            price: `$${18 + (i % 5)}`, 
            description: 'Signature dish, perfectly cooked.' 
        }),
        desserts: (i) => ({ 
            name: ['Chocolate Cake', 'Cheesecake', 'Ice Cream', 'Fruit Tart', 'Tiramisu', 'Panna Cotta', 'Brownie', 'Creme Brulee', 'Apple Pie'][i],
            price: `$${6 + (i % 3)}`, 
            description: 'Sweet ending to a perfect meal.' 
        }),
        drinks: (i) => ({ 
            name: ['Fresh Juice', 'Special Cocktail', 'Iced Tea', 'Smoothie', 'Coffee', 'Milkshake', 'Mocktail', 'Lemonade', 'Soda'][i],
            price: `$${4 + (i % 2)}`, 
            description: 'Refreshing choice, chilled perfectly.' 
        }),
    };

    return Array.from({ length: count }, (_, i) => ({
        ...baseItems[category](i),
        image: images[category][i]
    }));
};

const menuCategories = {
    starters: createMenuData('starters', 9),
    salads: createMenuData('salads', 9),
    mainCourse: createMenuData('mainCourse', 9),
    desserts: createMenuData('desserts', 9),
    drinks: createMenuData('drinks', 9),
};

const tabs = [
    { id: 'starters', label: 'Starters' },
    { id: 'salads', label: 'Salads' },
    { id: 'mainCourse', label: 'Main Course' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'drinks', label: 'Drinks' }
];

const OurMenu = () => {
    const [activeTab, setActiveTab] = useState('starters');

    return (
        <section id="menu" className="w-full py-12 overflow-hidden bg-white md:py-16">
            <div className="container px-4 mx-auto sm:px-6">
                
                {/* Section Header: Matches About Section */}
                <div className="mb-8 text-center md:mb-12" data-aos="fade-down" data-aos-duration="1000">
                    <h2 className="mb-2 text-4xl text-yellow-600 md:text-5xl font-cursive">
                        Our Menu
                    </h2>
                </div>

                {/* Tabs / Category Buttons - Reduced height like Book Table button */}
                <div 
                    className="flex flex-wrap justify-center gap-2 mb-8 md:gap-3 md:mb-12" 
                    data-aos="fade-up" 
                    data-aos-delay="200"
                >
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors duration-300 shadow-md ${
                                activeTab === tab.id
                                    ? 'bg-yellow-600 text-black'
                                    : 'bg-gray-900 text-white hover:bg-yellow-600 hover:text-black'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Menu Items Grid: Responsive columns */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
                    {menuCategories[activeTab].map((item, index) => (
                        <div 
                            key={index}
                            className="flex items-start p-3 space-x-3 transition-shadow duration-300 bg-white rounded-lg shadow-md md:space-x-4 md:p-4 hover:shadow-lg"
                            data-aos="fade-up"
                            data-aos-delay={index % 3 * 100}
                        >
                            {/* Image Thumbnail */}
                            <div className="flex-shrink-0 w-20 h-20 overflow-hidden rounded-lg shadow-md md:w-24 md:h-24">
                                <img 
                                    src={item.image} 
                                    alt={item.name}
                                    className="object-cover w-full h-full"
                                    loading="lazy"
                                />
                            </div>

                            {/* Content Area */}
                            <div className="flex-grow min-w-0">
                                {/* Title and Price Row */}
                                <div className="flex items-start justify-between mb-1">
                                    {/* Title */}
                                    <h3 className="flex-1 pr-2 text-base font-bold leading-tight text-yellow-600 md:text-lg">
                                        {item.name}
                                    </h3>
                                    {/* Price */}
                                    <span className="pl-2 text-base font-medium leading-none text-gray-900 md:text-lg whitespace-nowrap">
                                        {item.price}
                                    </span>
                                </div>

                                {/* Dotted Line Separator */}
                                <div className="w-full mb-2 border-b border-gray-300 border-dashed"></div>

                                {/* Description */}
                                <p className="text-xs leading-relaxed text-gray-600 md:text-sm">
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

export default OurMenu;