'use client'

import React, { useState, useEffect, useRef } from 'react';

import image1 from '@/public/image/Char-Grilled Kebabs on Rustic Plate.png';
import image2 from '@/public/image/Colorful Cocktail Trio on Marble Bar.png';
import image3 from '@/public/image/Elegant Meal with Fish and Wine.png';
import image4 from '@/public/image/Gourmet Crispy Fish Dish.png';

// Example slide data
const slides = [
  {
    headline: "Brewed to perfection",
    tagline: "Your perfect spot for coffee, pastries, and more.",
    button: "Explore menu",
    image: {image1}, // Use your hero image here
  },
  {
    headline: "Mesmerizing Flavors",
    tagline: "Experience the art of coffee with every sip.",
    button: "Explore menu",
    image: {image2}, // Use your hero image here
  },
  {
    headline: "Mesmerizing Flavors",
    tagline: "Experience the art of coffee with every sip.",
    button: "Explore menu",
    image: {image3}, // Use your hero image here
  },
  {
    headline: "Mesmerizing Flavors",
    tagline: "Experience the art of coffee with every sip.",
    button: "Explore menu",
    image: {image4}, // Use your hero image here
  },
  // Add more slides if needed
];

export const HeroSliderCarousel = () => {
  const [current, setCurrent] = useState(0);
  const timeout = useRef(null);

  // Automatic slider
  useEffect(() => {
    timeout.current = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearTimeout(timeout.current);
  }, [current]);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const goToSlide = (i) => setCurrent(i);

  return (
    <div className='relative w-full h-[460px] overflow-hidden bg-[#fcfaf7] rounded-3xl z-50'>
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute w-full h-full flex items-center justify-center px-8 transition-all duration-800 ease-[cubic-bezier(.62,.2,.3,1)] ${current === i ? 'opacity-100 scale-100 z-20 pointer-events-auto' : 'opacity-0 scale-95 z-10 pointer-events-none'}`}
          style={{
            background: `url(${slide.image}) center/cover, linear-gradient(135deg, #fcfaf7, #fbead3 70%)`,
          }}
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-12 max-w-xl text-center">
            <h1 className="text-[2.6rem] font-bold text-[#38230A] mb-4 mt-0 tracking-wide">{slide.headline}</h1>
            <div className="text-[1.3rem] text-[#6e5740] mb-8">{slide.tagline}</div>
            <button className="text-[1.1rem] py-3.5 px-8 rounded-full bg-gradient-to-r from-[#e7cf76] to-[#ad8742] text-[#38230A] font-bold border-none shadow-md cursor-pointer transition-all duration-300">{slide.button}</button>
          </div>
        </div>
      ))}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`w-[14px] h-[14px] rounded-full cursor-pointer shadow-sm transition-all duration-200 ${current === i ? 'bg-[#38230A] scale-110' : 'bg-[#ebdbbb] scale-100'}`}
            onClick={() => goToSlide(i)}
          />
        ))}
      </div>
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#fff7ec] border-none rounded-full text-[2.5rem] text-[#ad8742] px-2.5 py-1 shadow-md cursor-pointer opacity-70 z-30"
        onClick={prevSlide}
        aria-label="Previous Slide"
      >
        ‹
      </button>
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#fff7ec] border-none rounded-full text-[2.5rem] text-[#ad8742] px-2.5 py-1 shadow-md cursor-pointer opacity-70 z-30"
        onClick={nextSlide}
        aria-label="Next Slide"
      >
        ›
      </button>
    </div>
  );
};

// ...existing code...

// Export the component for use
export default HeroSliderCarousel;