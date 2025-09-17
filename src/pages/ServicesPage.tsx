import React, { useState } from 'react';
import { Hammer, Home, Palette, Truck, Shield, Users, ChevronRight, Check, Star, ArrowRight, Calendar, Phone, Mail } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router-dom';

const mainServices = [
  {
    icon: Hammer,
    title: 'Custom Furniture Design',
    description: 'Create bespoke furniture pieces tailored to your exact specifications and style preferences.',
    image: 'https://images.unsplash.com/photo-1696761868245-3e96dfb8620b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmdXJuaXR1cmUlMjB3b3Jrc2hvcCUyMGNyYWZ0c21hbnNoaXB8ZW58MXx8fHwxNzU3ODQ1NDg5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['3D Design Visualization', 'Premium Material Selection', 'Handcrafted Excellence', 'Lifetime Warranty'],
    price: 'Starting from $2,500',
    timeline: '6-12 weeks'
  },
  {
    icon: Home,
    title: 'Interior Design Consultation',
    description: 'Professional interior design services to transform your space with expert guidance and planning.',
    image: 'https://images.unsplash.com/photo-1552252662-5645195d14d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXJuaXR1cmUlMjBkZXNpZ24lMjBjb25zdWx0YXRpb24lMjBzZXJ2aWNlfGVufDF8fHx8MTc1Nzg0NTUwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Space Planning', 'Color & Material Consultation', 'Furniture Selection', '3D Room Visualization'],
    price: 'Starting from $150/hour',
    timeline: '2-4 weeks'
  },
  {
    icon: Palette,
    title: 'Furniture Restoration',
    description: 'Restore and refinish your cherished furniture pieces to their original beauty and beyond.',
    image: 'https://images.unsplash.com/photo-1724026502211-ff953e813194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Expert Assessment', 'Traditional Techniques', 'Color Matching', 'Protective Finishes'],
    price: 'Quote on inspection',
    timeline: '3-6 weeks'
  },
  {
    icon: Truck,
    title: 'White Glove Delivery',
    description: 'Premium delivery and installation service ensuring your furniture arrives in perfect condition.',
    image: 'https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzU3NzkyNzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    features: ['Professional Installation', 'Packaging Removal', 'Room Placement', 'Quality Inspection'],
    price: 'Starting from $199',
    timeline: '1-2 days'
  }
];

const supportServices = [
  {
    icon: Shield,
    title: 'Extended Warranty',
    description: 'Comprehensive protection for your investment',
    details: ['10-year structural warranty', '5-year finish warranty', 'Free annual maintenance', 'Priority repair service']
  },
  {
    icon: Users,
    title: 'Design Workshops',
    description: 'Learn furniture design and woodworking',
    details: ['Beginner to advanced classes', 'Expert instructors', 'All tools provided', 'Take home your creation']
  },
  {
    icon: Home,
    title: 'Virtual Consultations',
    description: 'Expert advice from anywhere',
    details: ['Video consultations', 'Room analysis', 'Style recommendations', 'Purchase guidance']
  }
];

const processSteps = [
  {
    step: 1,
    title: 'Initial Consultation',
    description: 'We discuss your vision, needs, and preferences to understand exactly what you\'re looking for.',
    duration: '1-2 hours'
  },
  {
    step: 2,
    title: 'Design & Planning',
    description: 'Our designers create detailed plans and 3D visualizations of your custom piece.',
    duration: '1-2 weeks'
  },
  {
    step: 3,
    title: 'Material Selection',
    description: 'Choose from our premium wood selection and finish options with expert guidance.',
    duration: '1 week'
  },
  {
    step: 4,
    title: 'Crafting',
    description: 'Master craftspeople bring your design to life using traditional techniques.',
    duration: '4-8 weeks'
  },
  {
    step: 5,
    title: 'Quality Control',
    description: 'Rigorous inspection ensures every detail meets our exacting standards.',
    duration: '1 week'
  },
  {
    step: 6,
    title: 'Delivery & Setup',
    description: 'White glove delivery and professional installation in your home.',
    duration: '1 day'
  }
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Homeowner',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b9db6d23?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    comment: 'The custom dining table WoodenWhisper created for us is absolutely stunning. The attention to detail and craftsmanship is unmatched.'
  },
  {
    name: 'Michael Chen',
    role: 'Interior Designer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    comment: 'I regularly recommend WoodenWhisper to my clients. Their design consultation service is professional and their execution is flawless.'
  },
  {
    name: 'Emma Rodriguez',
    role: 'Architect',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    comment: 'Working with WoodenWhisper on our restoration project was a pleasure. They brought our antique pieces back to life beautifully.'
  }
];

export function ServicesPage() {
  const [selectedService, setSelectedService] = useState(0);

  return (
    <div className="bg-[#FEFEFE] min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-[#F5F1EB]/30 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-[#6B6B6B] hover:text-[#8B4513]">Home</Link>
            <ChevronRight className="w-4 h-4 text-[#6B6B6B]" />
            <span className="text-[#3A3A3A]">Services</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-[#8B4513] text-white">Premium Services</Badge>
            <h1 className="mb-6">Our Services</h1>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              From custom furniture design to complete interior transformations, we offer comprehensive 
              services to bring your vision to life with exceptional craftsmanship and attention to detail.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {mainServices.map((service, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-white/90 rounded-full mb-3">
                      <service.icon className="w-6 h-6 text-[#8B4513]" />
                    </div>
                    <h3 className="text-white mb-1">{service.title}</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-[#6B6B6B] mb-6">{service.description}</p>
                  
                  <div className="space-y-4 mb-6">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-[#6B6B6B]">Starting Price:</span>
                        <div className="font-semibold text-[#8B4513]">{service.price}</div>
                      </div>
                      <div>
                        <span className="text-[#6B6B6B]">Timeline:</span>
                        <div className="font-semibold">{service.timeline}</div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="mb-3">What's Included:</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-3">
                          <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                          <span className="text-sm text-[#6B6B6B]">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Link to="/contact" className="flex-1">
                      <Button className="w-full bg-[#8B4513] hover:bg-[#7A3F12] text-white">
                        Get Quote
                      </Button>
                    </Link>
                    <Button variant="outline" className="border-[#8B4513] text-[#8B4513]">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 bg-[#F5F1EB]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Process</h2>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              From initial consultation to final delivery, we ensure every step exceeds your expectations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow relative">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-[#8B4513] text-white rounded-full flex items-center justify-center mx-auto mb-4 font-serif text-lg">
                    {step.step}
                  </div>
                  <h3 className="mb-3">{step.title}</h3>
                  <p className="text-[#6B6B6B] mb-4">{step.description}</p>
                  <Badge variant="secondary" className="text-[#8B4513]">
                    {step.duration}
                  </Badge>
                </CardContent>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-[#8B4513]/30" />
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Additional Services</h2>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              Comprehensive support services to enhance your WoodenWhisper experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {supportServices.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#F5F1EB] rounded-full mb-6 group-hover:bg-[#8B4513] group-hover:text-white transition-colors">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h3 className="mb-4">{service.title}</h3>
                  <p className="text-[#6B6B6B] mb-6">{service.description}</p>
                  <div className="space-y-2">
                    {service.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-center gap-3 text-sm">
                        <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span className="text-[#6B6B6B]">{detail}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Tabs */}
      <section className="py-20 bg-[#F5F1EB]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="custom" className="w-full">
            <div className="text-center mb-12">
              <h2 className="mb-4">Service Details</h2>
              <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4">
                <TabsTrigger value="custom">Custom Design</TabsTrigger>
                <TabsTrigger value="consultation">Consultation</TabsTrigger>
                <TabsTrigger value="restoration">Restoration</TabsTrigger>
                <TabsTrigger value="delivery">Delivery</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="custom" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="mb-6">Custom Furniture Design</h3>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="mb-2">Design Consultation</h4>
                        <p className="text-[#6B6B6B]">Work directly with our designers to create furniture that perfectly fits your space and style.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="mb-2">3D Visualization</h4>
                        <p className="text-[#6B6B6B]">See your piece before it's built with detailed 3D renderings and virtual room placement.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="mb-2">Master Craftsmanship</h4>
                        <p className="text-[#6B6B6B]">Every custom piece is handcrafted by our master woodworkers using premium materials.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1696761868245-3e96dfb8620b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmdXJuaXR1cmUlMjB3b3Jrc2hvcCUyMGNyYWZ0c21hbnNoaXB8ZW58MXx8fHwxNzU3ODQ1NDg5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Custom design process"
                    className="w-full h-96 object-cover rounded-xl shadow-lg"
                  />
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="consultation" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1552252662-5645195d14d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXJuaXR1cmUlMjBkZXNpZ24lMjBjb25zdWx0YXRpb24lMjBzZXJ2aWNlfGVufDF8fHx8MTc1Nzg0NTUwN3ww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Interior consultation"
                    className="w-full h-96 object-cover rounded-xl shadow-lg"
                  />
                </div>
                <div>
                  <h3 className="mb-6">Interior Design Consultation</h3>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="mb-2">Space Assessment</h4>
                        <p className="text-[#6B6B6B]">Professional evaluation of your space to maximize functionality and aesthetics.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="mb-2">Style Development</h4>
                        <p className="text-[#6B6B6B]">Create a cohesive design vision that reflects your personality and lifestyle.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="mb-2">Implementation Support</h4>
                        <p className="text-[#6B6B6B]">Ongoing guidance throughout the design process to ensure perfect execution.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="restoration" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="mb-6">Furniture Restoration</h3>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="mb-2">Expert Assessment</h4>
                        <p className="text-[#6B6B6B]">Detailed evaluation to determine the best restoration approach for your piece.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="mb-2">Traditional Techniques</h4>
                        <p className="text-[#6B6B6B]">Time-honored restoration methods that preserve the integrity of antique pieces.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="mb-2">Perfect Matching</h4>
                        <p className="text-[#6B6B6B]">Color and finish matching that makes repairs virtually invisible.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1724026502211-ff953e813194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Furniture restoration"
                    className="w-full h-96 object-cover rounded-xl shadow-lg"
                  />
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="delivery" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzU3NzkyNzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="White glove delivery"
                    className="w-full h-96 object-cover rounded-xl shadow-lg"
                  />
                </div>
                <div>
                  <h3 className="mb-6">White Glove Delivery</h3>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="mb-2">Careful Handling</h4>
                        <p className="text-[#6B6B6B]">Specialized packaging and handling to ensure your furniture arrives in perfect condition.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="mb-2">Professional Setup</h4>
                        <p className="text-[#6B6B6B]">Expert installation and placement exactly where you want it in your home.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="mb-2">Clean Finish</h4>
                        <p className="text-[#6B6B6B]">Complete packaging removal and final quality check before we leave.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">What Our Clients Say</h2>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              Hear from customers who have experienced our exceptional service firsthand.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-[#6B6B6B] mb-6 italic">"{testimonial.comment}"</p>
                  <div className="flex items-center justify-center gap-4">
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="text-left">
                      <div className="font-medium">{testimonial.name}</div>
                      <div className="text-sm text-[#6B6B6B]">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-[#F5F1EB]/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-[#6B6B6B] mb-8">
            Let's discuss how we can bring your furniture vision to life with our expert services.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center justify-center gap-3">
              <Phone className="w-5 h-5 text-[#8B4513]" />
              <span>(555) 123-4567</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Mail className="w-5 h-5 text-[#8B4513]" />
              <span>hello@woodenwhisper.com</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Calendar className="w-5 h-5 text-[#8B4513]" />
              <span>Schedule Consultation</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-[#8B4513] hover:bg-[#7A3F12] text-white">
                Get Started Today
              </Button>
            </Link>
            <Link to="/shop">
              <Button size="lg" variant="outline" className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white">
                Browse Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}