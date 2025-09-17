import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

const categories = [
  {
    id: 1,
    name: 'Living Room',
    image: "https://images.unsplash.com/photo-1680503146454-0fe569cef4eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: 'Comfort meets style',
    count: '120+ Items'
  },
  {
    id: 2,
    name: 'Bedroom',
    image: "https://images.unsplash.com/photo-1583221742001-9ad88bf233ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBiZWRyb29tJTIwZnVybml0dXJlJTIwYmVkfGVufDF8fHx8MTc1Nzg0MzIwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: 'Rest in luxury',
    count: '85+ Items'
  },
  {
    id: 3,
    name: 'Dining',
    image: "https://images.unsplash.com/photo-1750105019321-ccffe4d1f2c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5pbmclMjByb29tJTIwd29vZGVuJTIwdGFibGV8ZW58MXx8fHwxNzU3ODQzMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: 'Gather in elegance',
    count: '95+ Items'
  },
  {
    id: 4,
    name: 'Office',
    image: "https://images.unsplash.com/photo-1630283017751-76e1fbb14d91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NzgyNTE1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: 'Work inspired',
    count: '60+ Items'
  }
];

export function FeaturedCategories() {
  return (
    <section className="py-20 bg-gradient-to-b from-[#F5F1EB]/20 to-[#FEFEFE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-6 bg-gradient-to-r from-[#8B4513] to-[#3A3A3A] bg-clip-text text-transparent">
            Featured Collections
          </h2>
          <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto leading-relaxed">
            Discover our carefully curated furniture collections, designed to transform every space in your home with unparalleled craftsmanship and timeless elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.name.toLowerCase().replace(' ', '-')}`}
              className="group cursor-pointer block"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
                <div className="aspect-[4/5] relative">
                  <ImageWithFallback
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Category Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="text-sm text-white/80 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {category.count}
                      </div>
                      <h3 className="text-2xl font-serif mb-2 group-hover:text-[#F5F1EB] transition-colors duration-300">
                        {category.name}
                      </h3>
                      <p className="text-white/90 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                        {category.description}
                      </p>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                        <Button size="sm" className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                          Explore Collection
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Categories Button */}
        <div className="text-center">
          <Link to="/shop">
            <Button size="lg" className="bg-[#8B4513] hover:bg-[#7A3F12] text-white px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300">
              View All Categories
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}