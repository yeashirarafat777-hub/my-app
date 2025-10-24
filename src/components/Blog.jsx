import React, { useEffect } from 'react';
import AOS from 'aos';

const Blog = () => {
  
  const blogPosts = [
    {
      title: 'Special Cooking Tips',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed nam repellat nobis obcaecati sint distinctio.',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '1st Jan, 2022'
    },
    {
      title: 'Restaurant Specials',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed nam repellat nobis obcaecati sint distinctio.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '1st Jan, 2022'
    },
    {
      title: 'Best Food Trends',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed nam repellat nobis obcaecati sint distinctio.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '1st Jan, 2022'
    }
  ];

 
  useEffect(() => {
    AOS.init({
      duration: 800, 
      once: true, 
    });
  }, []);

  return (
    <section id="blog" className="py-12 bg-white md:py-16">
      <div className="container px-4 mx-auto sm:px-6">
       
        <div className="mb-8 text-center md:mb-12" data-aos="fade-up">
          <h2 className="mb-2 text-4xl text-yellow-600 md:text-5xl font-cursive">
            Our Blogs
          </h2>
        </div>

        
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-6">
          {blogPosts.map((post, index) => (
            <article 
              key={index}
              className="overflow-hidden transition-all duration-300 bg-white shadow-lg hover:shadow-xl"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
             
              <div className="relative">
                
                <div className="absolute z-10 px-3 py-1 text-sm font-bold text-white bg-black top-4 left-4 bg-opacity-70">
                  {post.date}
                </div>
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="object-cover w-full h-48" // Reduced height
                />
              </div>

             
              <div className="p-4">
                <h3 className="mb-2 text-lg font-bold text-yellow-600">{post.title}</h3>
                <p className="mb-4 text-sm text-gray-600">{post.description}</p>
                
                
                <a 
                  href="#" 
                  className="inline-block px-4 py-2 text-xs font-semibold text-yellow-600 transition-colors duration-300 border border-yellow-600 hover:bg-yellow-600 hover:text-white"
                >
                  Read More
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;