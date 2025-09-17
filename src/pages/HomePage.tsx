import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Leaf, Shield, Users, Star, Clock, CheckCircle, Sparkles, Crown, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { HeroSection } from '../components/HeroSection';
import { FeaturedCategories } from '../components/FeaturedCategories';
import { ProductShowcase } from '../components/ProductShowcase';
import { Testimonials } from '../components/Testimonials';
import { Newsletter } from '../components/Newsletter';

const luxuryFeatures = [
  {
    icon: Crown,
    title: 'Premium Craftsmanship',
    description: 'Every piece is meticulously handcrafted by master artisans with over 30 years of experience.',
    gradient: 'from-amber-400 to-amber-600'
  },
  {
    icon: Shield,
    title: 'Lifetime Warranty',
    description: 'We stand behind our quality with comprehensive lifetime warranty on all structural components.',
    gradient: 'from-emerald-400 to-emerald-600'
  },
  {
    icon: Leaf,
    title: 'Sustainable Materials',
    description: 'Responsibly sourced premium hardwoods from certified sustainable forests worldwide.',
    gradient: 'from-green-400 to-green-600'
  },
  {
    icon: Sparkles,
    title: 'Bespoke Design',
    description: 'Custom furniture designed specifically for your space, style, and lifestyle requirements.',
    gradient: 'from-purple-400 to-purple-600'
  }
];

const statsData = [
  { number: '30+', label: 'Years of Excellence', icon: Award },
  { number: '10,000+', label: 'Happy Customers', icon: Users },
  { number: '25+', label: 'Design Awards', icon: Star },
  { number: '100%', label: 'Satisfaction Rate', icon: Heart }
];

const processSteps = [
  {
    step: '01',
    title: 'Consultation',
    description: 'We begin with understanding your vision, style preferences, and space requirements.',
    image: 'https://images.unsplash.com/photo-1655149588581-49191c89e470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwd29vZGVuJTIwZnVybml0dXJlJTIwY3JhZnRzbWFuc2hpcHxlbnwxfHx8fDE3NTgwOTcwNjl8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    step: '02',
    title: 'Design',
    description: 'Our designers create detailed plans and 3D visualizations of your custom piece.',
    image: 'https://images.unsplash.com/photo-1704428381443-03121831cc3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwbW9kZXJuJTIwbGl2aW5nJTIwcm9vbSUyMGRlc2lnbnxlbnwxfHx8fDE3NTgwOTcwNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    step: '03',
    title: 'Crafting',
    description: 'Master craftspeople bring your vision to life using traditional techniques and premium materials.',
    image: 'https://images.unsplash.com/photo-1640684666381-2e4a56056a0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdoLWVuZCUyMGZ1cm5pdHVyZSUyMGNyYWZ0aW5nJTIwd29ya3Nob3B8ZW58MXx8fHwxNzU4MDk3MDc4fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    step: '04',
    title: 'Delivery',
    description: 'White-glove delivery and professional installation ensure perfect placement in your home.',
    image: 'https://images.unsplash.com/photo-1722268994698-b85790171832?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob21lJTIwaW50ZXJpb3IlMjBkZXNpZ24lMjBmdXJuaXR1cmV8ZW58MXx8fHwxNzU4MDk3MDc1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* Enhanced Hero Section */}
      <HeroSection />

      {/* Luxury Introduction Section */}
      <section className="py-20 bg-gradient-to-b from-[#FEFEFE] to-[#F5F1EB]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white px-6 py-2 text-sm font-medium">
              <Crown className="w-4 h-4 mr-2" />
              Luxury Furniture Since 1994
            </Badge>
            <h2 className="mb-6 bg-gradient-to-r from-[#8B4513] to-[#3A3A3A] bg-clip-text text-transparent">
              Where Craftsmanship Meets Luxury
            </h2>
            <p className="text-xl text-[#6B6B6B] max-w-4xl mx-auto leading-relaxed">
              For over three decades, WoodenWhisper has been creating extraordinary furniture pieces that transform houses into homes. 
              Each piece tells a story of uncompromising quality, sustainable practices, and timeless design.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {luxuryFeatures.map((feature, index) => (
              <Card key={index} className="group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-white to-[#F5F1EB]/20">
                <CardContent className="p-8 text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${feature.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="mb-4 group-hover:text-[#8B4513] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-[#6B6B6B] leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
                <div className="absolute inset-0 bg-gradient-to-r from-[#8B4513]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <FeaturedCategories />

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-r from-[#8B4513] via-[#A0522D] to-[#8B4513] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-6 text-white">
              Trusted by Thousands Worldwide
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Our commitment to excellence has earned us recognition and loyalty from customers across the globe.
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {statsData.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 group-hover:bg-white/30 transition-colors">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl lg:text-5xl font-serif text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-white/90 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 border border-white/20 rounded-full" />
        <div className="absolute bottom-10 right-10 w-32 h-32 border border-white/10 rounded-full" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white/15 rounded-full" />
      </section>

      {/* Product Showcase */}
      <ProductShowcase />

      {/* Our Process Section */}
      <section className="py-20 bg-gradient-to-b from-[#F5F1EB]/20 to-[#FEFEFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-[#8B4513] text-white px-6 py-2">
              <CheckCircle className="w-4 h-4 mr-2" />
              Our Process
            </Badge>
            <h2 className="mb-6">
              From Vision to Reality
            </h2>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              Experience our meticulous four-step process that ensures every piece exceeds your expectations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            {processSteps.map((step, index) => (
              <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}>
                <div className="flex-1">
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
                    <ImageWithFallback
                      src={step.image}
                      alt={step.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="text-6xl font-serif text-white/30 leading-none">
                        {step.step}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex-1 text-center lg:text-left">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-[#8B4513] text-white rounded-full mb-4 text-xl font-serif">
                    {step.step}
                  </div>
                  <h3 className="mb-4">
                    {step.title}
                  </h3>
                  <p className="text-[#6B6B6B] text-lg leading-relaxed mb-6">
                    {step.description}
                  </p>
                  {index === processSteps.length - 1 && (
                    <Link to="/services">
                      <Button className="bg-[#8B4513] hover:bg-[#7A3F12] text-white">
                        Learn More About Our Process
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship Showcase */}
      <section className="py-20 bg-[#3A3A3A] text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1640684666381-2e4a56056a0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdoLWVuZCUyMGZ1cm5pdHVyZSUyMGNyYWZ0aW5nJTIwd29ya3Nob3B8ZW58MXx8fHwxNzU4MDk3MDc4fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Craftsmanship"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3A3A3A]/90 to-[#8B4513]/90" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-white/20 text-white border-white/30">
                <Award className="w-4 h-4 mr-2" />
                Master Craftsmanship
              </Badge>
              
              <h2 className="mb-6 text-white">
                Three Decades of Excellence
              </h2>
              
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Every WoodenWhisper piece is a testament to the skill and dedication of our master craftspeople. 
                Using time-honored techniques passed down through generations, we create furniture that will be 
                treasured for years to come.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-white/90">Hand-selected premium hardwoods</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-white/90">Traditional joinery techniques</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-white/90">Eco-friendly finishing processes</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-white/90">Rigorous quality inspections</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/about">
                  <Button size="lg" className="bg-white text-[#8B4513] hover:bg-white/90">
                    Our Story
                  </Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[#8B4513]">
                    Custom Furniture
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                  <div className="text-3xl font-serif text-white mb-2">30+</div>
                  <div className="text-white/80 text-sm">Years Experience</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                  <div className="text-3xl font-serif text-white mb-2">100%</div>
                  <div className="text-white/80 text-sm">Handcrafted</div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                  <div className="text-3xl font-serif text-white mb-2">25+</div>
                  <div className="text-white/80 text-sm">Design Awards</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                  <div className="text-3xl font-serif text-white mb-2">∞</div>
                  <div className="text-white/80 text-sm">Warranty</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-[#F5F1EB] to-[#E8E0D4] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-[#8B4513] rounded-full -translate-x-36 -translate-y-36" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8B4513] rounded-full translate-x-48 translate-y-48" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-6 bg-[#8B4513] text-white px-6 py-2 text-lg">
            <Sparkles className="w-5 h-5 mr-2" />
            Ready to Transform Your Space?
          </Badge>
          
          <h2 className="mb-6">
            Start Your Furniture Journey Today
          </h2>
          
          <p className="text-xl text-[#6B6B6B] mb-10 leading-relaxed">
            Whether you're looking for a single statement piece or furnishing an entire home, 
            our team is here to help you create something extraordinary.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/shop">
              <Button size="lg" className="bg-[#8B4513] hover:bg-[#7A3F12] text-white px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300">
                <Crown className="w-5 h-5 mr-2" />
                Shop Collection
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300">
                <Clock className="w-5 h-5 mr-2" />
                Custom Design
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300">
                <Users className="w-5 h-5 mr-2" />
                Get Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <Newsletter />
    </div>
  );
}