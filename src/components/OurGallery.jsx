import React, { useState, useEffect } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react'; 

// High-quality food images from Unsplash - 8 items per category
const baseGalleryItems = [
    // Breakfast Items (8)
    { 
        category: 'breakfast', 
        name: 'Omelette Paratha', 
        image: 'https://i.pinimg.com/1200x/ad/1a/a7/ad1aa70af6c308fb8625a1acc9cd9db8.jpg' 
    },
    { 
        category: 'breakfast', 
        name: 'Sabzi Paratha', 
        image: 'https://i.pinimg.com/736x/b7/3f/66/b73f667d010037cfea5dcd4a81672148.jpg' 
    },
    { 
        category: 'breakfast', 
        name: 'Masala Dosa', 
        image: 'https://i.pinimg.com/736x/17/ce/2f/17ce2f1b4d0eb6eaa0a745e482adb42e.jpg' 
    },
    { 
        category: 'breakfast', 
        name: 'Poha', 
        image: 'https://i.pinimg.com/736x/37/a3/ed/37a3edd3f4d3ad128f909b89fd39800d.jpg' 
    },
    { 
        category: 'breakfast', 
        name: 'Idli Sambar', 
        image: 'https://i.pinimg.com/1200x/c8/5f/8c/c85f8cb907399399eda89c371a92c195.jpg' 
    },
    { 
        category: 'breakfast', 
        name: 'Aloo Paratha', 
        image: 'https://i.pinimg.com/736x/3b/9e/31/3b9e31f71ba59fcd698b5004a6da0906.jpg' 
    },
    { 
        category: 'breakfast', 
        name: 'French Toast', 
        image: 'https://i.pinimg.com/1200x/47/0a/57/470a5707c29ce39c3af15cc829d8d1c9.jpg' 
    },
    { 
        category: 'breakfast', 
        name: 'Pancakes', 
        image: 'https://i.pinimg.com/736x/7c/48/74/7c4874cff8e38ff9b4c601aebb0c4eb5.jpg' 
    },

    // Lunch Items (8)
    { 
        category: 'lunch', 
        name: 'Khichdi', 
        image: 'https://images.unsplash.com/photo-1547496500-ee22684784a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'lunch', 
        name: 'Veg Rice', 
        image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'lunch', 
        name: 'Butter Chicken', 
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'lunch', 
        name: 'Biryani', 
        image: 'https://images.unsplash.com/photo-1563379091339-03246963d96f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'lunch', 
        name: 'Dal Makhani', 
        image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'lunch', 
        name: 'Paneer Butter', 
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'lunch', 
        name: 'Fish Curry', 
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'lunch', 
        name: 'Chicken Curry', 
        image: 'https://images.unsplash.com/photo-1594220310214-5d5d8c63f114?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },

    // Desserts Items (8)
    { 
        category: 'desserts', 
        name: 'Ice Cream', 
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'desserts', 
        name: 'Chocolate Cake', 
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'desserts', 
        name: 'Gulab Jamun', 
        image: 'https://images.unsplash.com/photo-1563729781478-f3554e2b0273?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'desserts', 
        name: 'Rasgulla', 
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'desserts', 
        name: 'Pastry', 
        image: 'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'desserts', 
        name: 'Cheesecake', 
        image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'desserts', 
        name: 'Fruit Tart', 
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'desserts', 
        name: 'Tiramisu', 
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },

    // Drinks Items (8)
    { 
        category: 'drinks', 
        name: 'Coffee', 
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'drinks', 
        name: 'Tea', 
        image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'drinks', 
        name: 'Fresh Juice', 
        image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'drinks', 
        name: 'Smoothie', 
        image: 'https://images.unsplash.com/photo-1505252585461-04db1a846087?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'drinks', 
        name: 'Milkshake', 
        image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'drinks', 
        name: 'Lemonade', 
        image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'drinks', 
        name: 'Mocktail', 
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    },
    { 
        category: 'drinks', 
        name: 'Iced Tea', 
        image: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60' 
    }
];

const categories = [
    { id: 'breakfast', label: 'Breakfast' },
    { id: 'lunch', label: 'Lunch' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'drinks', label: 'Drinks' }
];

// Smooth Lightbox Component
const ImageLightbox = ({ items, currentIndex, onClose, onNavigate }) => {
    if (currentIndex === null) return null;

    const currentItem = items[currentIndex];
    const totalItems = items.length;

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 bg-black bg-opacity-90">
            <button 
                className="absolute z-50 text-white transition-all top-6 right-6 hover:text-yellow-600 hover:scale-110"
                onClick={onClose}
            >
                <X className="w-8 h-8" strokeWidth={2} />
            </button>
            
            <div className="relative flex items-center justify-center w-full h-full p-4">
                {totalItems > 1 && (
                    <button 
                        className="absolute z-20 p-3 text-white transition-all bg-black bg-opacity-50 left-4 md:left-10 hover:bg-opacity-80 hover:scale-110"
                        onClick={() => onNavigate(-1)}
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                )}

                <div className="max-w-4xl max-h-[85vh] overflow-hidden shadow-2xl transition-all duration-500">
                    <img 
                        src={currentItem.image} 
                        alt={currentItem.name}
                        className="object-contain w-full h-full"
                    />
                </div>
                
                {totalItems > 1 && (
                    <button 
                        className="absolute z-20 p-3 text-white transition-all bg-black bg-opacity-50 right-4 md:right-10 hover:bg-opacity-80 hover:scale-110"
                        onClick={() => onNavigate(1)}
                    >
                        <ChevronRight className="w-6 h-6" />
                    </button>
                )}
            </div>

            <div className="absolute px-4 py-1 text-sm text-white transform -translate-x-1/2 bg-black bg-opacity-70 bottom-6 left-1/2">
                {currentIndex + 1} of {totalItems}
            </div>
        </div>
    );
};

// Main Gallery Component
const OurGallery = () => {
  const [activeCategory, setActiveCategory] = useState('breakfast');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = baseGalleryItems.filter(item => item.category === activeCategory);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };
  
  const navigateLightbox = (direction) => {
    const total = filteredItems.length;
    let newIndex = (lightboxIndex + direction) % total;
    if (newIndex < 0) newIndex = total - 1;
    setLightboxIndex(newIndex);
  };

  return (
    <>
      <section id="gallery" className="w-full py-12 bg-gray-50 md:py-16">
        <div className="container px-4 mx-auto sm:px-6">
          
          {/* Header */}
          <div className="mb-8 text-center md:mb-12" data-aos="fade-down">
            <h2 className="mb-2 text-4xl text-yellow-600 md:text-5xl font-cursive">
                Our Gallery
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 md:gap-3 md:mb-12" data-aos="fade-up">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold uppercase transition-all shadow-md ${
                  activeCategory === category.id
                    ? 'bg-yellow-600 text-black'
                    : 'bg-gray-900 text-white hover:bg-yellow-600 hover:text-black'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
            {filteredItems.map((item, index) => (
              <div 
                key={index}
                className="relative overflow-hidden bg-white shadow-lg cursor-pointer group hover:shadow-xl"
                data-aos="zoom-in"
                data-aos-delay={index % 4 * 100}
                onClick={() => openLightbox(index)}
              >
                {/* Image */}
                <div className="w-full h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="object-cover w-full h-full transition-transform group-hover:scale-110"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-30">
                  {/* Category Tag */}
                  <div className="absolute top-2 left-2">
                    <span className="px-2 py-1 text-xs font-semibold text-black uppercase bg-yellow-600">
                      {item.category}
                    </span>
                  </div>

                  {/* Zoom Icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <ZoomIn className="w-6 h-6 p-1 text-white border border-white hover:scale-110" />
                  </div>

                  {/* Product Name */}
                  <div className="absolute bottom-2 left-2">
                    <h3 className="text-base font-bold text-white">
                      {item.name}
                    </h3>
                  </div>

                  {/* Darken on hover */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <ImageLightbox 
        items={filteredItems} 
        currentIndex={lightboxIndex} 
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
      />
    </>
  );
};

export default OurGallery;