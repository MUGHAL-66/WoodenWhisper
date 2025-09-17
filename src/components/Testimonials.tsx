import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    rating: 5,
    comment: 'The quality of WoodenWhisper furniture is exceptional. Our dining table has become the centerpiece of our home.',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b213?w=100&h=100&fit=crop&crop=face',
    product: 'Walnut Dining Table'
  },
  {
    id: 2,
    name: 'Michael Chen',
    rating: 5,
    comment: 'Beautiful craftsmanship and attention to detail. The oak coffee table exceeded our expectations.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    product: 'Oak Coffee Table'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    rating: 5,
    comment: 'Love the minimalist design and premium quality. The armchair is both stylish and incredibly comfortable.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    product: 'Luxury Armchair'
  },
  {
    id: 4,
    name: 'David Thompson',
    rating: 5,
    comment: 'Outstanding service and delivery. The bedroom furniture transformed our entire space beautifully.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    product: 'Modern Bed Frame'
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  return (
    <section className="py-16 bg-[#F5F1EB]/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-[#3A3A3A] mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-[#6B6B6B]">
            Discover why families trust WoodenWhisper for their furniture needs
          </p>
        </div>

        <div className="relative">
          {/* Testimonial Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 min-h-[300px] flex flex-col justify-center">
            <div className="flex flex-col items-center text-center">
              {/* Stars */}
              <div className="flex items-center mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                  />
                ))}
              </div>

              {/* Comment */}
              <blockquote className="text-xl text-[#3A3A3A] mb-8 leading-relaxed italic max-w-2xl">
                "{testimonials[currentIndex].comment}"
              </blockquote>

              {/* Customer Info */}
              <div className="flex items-center">
                <ImageWithFallback
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-[#F5F1EB]"
                />
                <div className="text-left">
                  <div className="font-serif text-lg text-[#3A3A3A]">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-[#6B6B6B] text-sm">
                    Purchased: {testimonials[currentIndex].product}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white border-[#F5F1EB] shadow-lg"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white border-[#F5F1EB] shadow-lg"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentIndex
                    ? 'bg-[#8B4513] scale-110'
                    : 'bg-[#F5F1EB] hover:bg-[#8B4513]/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}