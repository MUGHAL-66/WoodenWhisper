import React from 'react';
import { Award, Heart, Leaf, Users, Clock, Globe, ChevronRight, Star } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router-dom';

const achievements = [
  { icon: Award, label: 'Awards Won', value: '25+' },
  { icon: Users, label: 'Happy Customers', value: '10,000+' },
  { icon: Clock, label: 'Years Experience', value: '30+' },
  { icon: Globe, label: 'Countries Served', value: '15+' }
];

const values = [
  {
    icon: Heart,
    title: 'Craftsmanship',
    description: 'Every piece is meticulously handcrafted by skilled artisans using traditional techniques passed down through generations.'
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'We source our materials responsibly and use eco-friendly processes to minimize our environmental impact.'
  },
  {
    icon: Award,
    title: 'Quality',
    description: 'Only the finest materials and construction methods are used to ensure each piece will last for generations.'
  },
  {
    icon: Users,
    title: 'Service',
    description: 'Our dedicated team provides personalized service to help you find the perfect furniture for your home.'
  }
];

const team = [
  {
    name: 'Marcus Thornfield',
    role: 'Founder & Master Craftsman',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    description: 'With over 30 years of experience, Marcus founded WoodenWhisper to bring traditional woodworking excellence to modern homes.'
  },
  {
    name: 'Sarah Chen',
    role: 'Head of Design',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b9db6d23?w=400&h=400&fit=crop&crop=face',
    description: 'Sarah leads our design team, blending contemporary aesthetics with timeless functionality in every piece.'
  },
  {
    name: 'David Mitchell',
    role: 'Quality Director',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    description: 'David ensures every piece meets our exacting standards before it reaches your home.'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Sustainability Manager',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
    description: 'Elena oversees our commitment to environmental responsibility and sustainable practices.'
  }
];

const timeline = [
  {
    year: '1994',
    title: 'The Beginning',
    description: 'Marcus Thornfield opens his first workshop in Vermont, focusing on handcrafted dining tables.'
  },
  {
    year: '2001',
    title: 'Growing Recognition',
    description: 'WoodenWhisper wins its first design award and expands to include bedroom and living room furniture.'
  },
  {
    year: '2010',
    title: 'Digital Expansion',
    description: 'Launch of our online platform, making our craftsmanship accessible to customers nationwide.'
  },
  {
    year: '2018',
    title: 'Sustainability Focus',
    description: 'Implementation of our comprehensive sustainability program and eco-friendly practices.'
  },
  {
    year: '2024',
    title: 'Future Forward',
    description: 'Continued innovation while maintaining our commitment to traditional craftsmanship.'
  }
];

export function AboutPage() {
  return (
    <div className="bg-[#FEFEFE] min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-[#F5F1EB]/30 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-[#6B6B6B] hover:text-[#8B4513]">Home</Link>
            <ChevronRight className="w-4 h-4 text-[#6B6B6B]" />
            <span className="text-[#3A3A3A]">About</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-[#8B4513] text-white">Est. 1994</Badge>
              <h1 className="mb-6">About WoodenWhisper</h1>
              <p className="text-xl text-[#6B6B6B] mb-6 leading-relaxed">
                For over three decades, WoodenWhisper has been creating furniture that tells a story. 
                Each piece is a testament to our commitment to exceptional craftsmanship, sustainable 
                practices, and timeless design.
              </p>
              <p className="text-lg text-[#6B6B6B] mb-8 leading-relaxed">
                From our workshop in Vermont to your home, we believe that furniture should be more 
                than functional—it should be heirloom quality, environmentally conscious, and 
                beautifully designed to enhance your life for generations.
              </p>
              <div className="flex gap-4">
                <Link to="/shop">
                  <Button className="bg-[#8B4513] hover:bg-[#7A3F12] text-white">
                    Explore Our Collection
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white">
                    Visit Our Workshop
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1696761868245-3e96dfb8620b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmdXJuaXR1cmUlMjB3b3Jrc2hvcCUyMGNyYWZ0c21hbnNoaXB8ZW58MXx8fHwxNzU3ODQ1NDg5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Master craftsman at work"
                    className="w-full h-48 object-cover rounded-xl shadow-lg"
                  />
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1724026502211-ff953e813194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Finished furniture piece"
                    className="w-full h-32 object-cover rounded-xl shadow-lg"
                  />
                </div>
                <div className="space-y-4 mt-8">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1680503146454-0fe569cef4eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Wood selection"
                    className="w-full h-32 object-cover rounded-xl shadow-lg"
                  />
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1568115286680-d203e08a8be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmdXJuaXR1cmUlMjBhcm1jaGFpcnxlbnwxfHx8fDE3NTc4NDMyMDh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Premium materials"
                    className="w-full h-48 object-cover rounded-xl shadow-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-[#F5F1EB]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#8B4513] text-white rounded-full mb-4">
                  <achievement.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl font-serif text-[#8B4513] mb-2">{achievement.value}</div>
                <div className="text-[#6B6B6B]">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Values</h2>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              These core principles guide everything we do, from selecting materials to 
              delivering your finished piece.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#F5F1EB] rounded-full mb-6">
                    <value.icon className="w-8 h-8 text-[#8B4513]" />
                  </div>
                  <h3 className="mb-4">{value.title}</h3>
                  <p className="text-[#6B6B6B] leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Timeline */}
      <section className="py-20 bg-[#F5F1EB]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Journey</h2>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              Three decades of growth, innovation, and unwavering commitment to quality craftsmanship.
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#8B4513]/20"></div>
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="text-2xl font-serif text-[#8B4513] mb-2">{item.year}</div>
                        <h3 className="mb-3">{item.title}</h3>
                        <p className="text-[#6B6B6B]">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-[#8B4513] rounded-full border-4 border-white shadow-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Meet Our Team</h2>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              The passionate craftspeople and designers who bring our vision to life.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="mb-6">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover mb-4 group-hover:scale-105 transition-transform duration-300"
                    />
                    <h3 className="mb-1">{member.name}</h3>
                    <div className="text-[#8B4513] font-medium mb-3">{member.role}</div>
                    <p className="text-[#6B6B6B] text-sm leading-relaxed">{member.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship Process */}
      <section className="py-20 bg-[#F5F1EB]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6">The Art of Craftsmanship</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#8B4513] text-white rounded-full flex items-center justify-center font-medium">1</div>
                  <div>
                    <h4 className="mb-2">Material Selection</h4>
                    <p className="text-[#6B6B6B]">We carefully source premium hardwoods from sustainable forests, selecting only the finest grains.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#8B4513] text-white rounded-full flex items-center justify-center font-medium">2</div>
                  <div>
                    <h4 className="mb-2">Expert Crafting</h4>
                    <p className="text-[#6B6B6B]">Master craftspeople use traditional techniques combined with modern precision tools.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#8B4513] text-white rounded-full flex items-center justify-center font-medium">3</div>
                  <div>
                    <h4 className="mb-2">Quality Assurance</h4>
                    <p className="text-[#6B6B6B]">Every piece undergoes rigorous quality checks to ensure it meets our exacting standards.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#8B4513] text-white rounded-full flex items-center justify-center font-medium">4</div>
                  <div>
                    <h4 className="mb-2">Perfect Finish</h4>
                    <p className="text-[#6B6B6B]">Hand-applied finishes protect and enhance the natural beauty of the wood.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1696761868245-3e96dfb8620b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmdXJuaXR1cmUlMjB3b3Jrc2hvcCUyMGNyYWZ0c21hbnNoaXB8ZW58MXx8fHwxNzU3ODQ1NDg5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Craftsman working on furniture"
                className="w-full h-96 object-cover rounded-xl shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-xl"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="font-medium">Master Crafted</span>
                </div>
                <p className="text-white/90">Every piece tells a story of dedication and skill</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Ready to Experience WoodenWhisper?</h2>
          <p className="text-xl text-[#6B6B6B] mb-8">
            Discover furniture that's built to last, designed to inspire, and crafted with care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop">
              <Button size="lg" className="bg-[#8B4513] hover:bg-[#7A3F12] text-white">
                Shop Our Collection
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white">
                Custom Design Service
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}