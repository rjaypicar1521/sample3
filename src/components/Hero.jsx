import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80',
      title: 'Your Dream House',
      subtitle: 'A Premium Revolution Slider Template for your Website Highlights & Multi-Media Content.',
    },
    {
      image: 'https://images.unsplash.com/photo-1541976590-713941681591?w=1920&q=80',
      title: 'Always Dedicated',
      subtitle: 'A Premium Revolution Slider Template for your Website Highlights & Multi-Media Content.',
    },
    {
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&q=80',
      title: 'True Construction',
      subtitle: 'A Premium Revolution Slider Template for your Website Highlights & Multi-Media Content.',
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen mt-20 overflow-hidden">
      {/* Slide Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      ))}

      {/* Content */}
      <div className="relative container mx-auto h-full flex items-center">
        <div className="max-w-2xl text-white">
          <h2 className="text-5xl md:text-7xl font-bold mb-6">{slides[currentSlide].title}</h2>
          <p className="text-lg md:text-xl mb-8 opacity-90">{slides[currentSlide].subtitle}</p>
          <a
            href="#"
            className="inline-block bg-[#D4AF37] text-white px-8 py-4 font-semibold text-sm hover:bg-[#B8962E] transition"
          >
            READ MORE
          </a>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 transition"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 transition"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition ${
              index === currentSlide ? 'bg-[#D4AF37]' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;