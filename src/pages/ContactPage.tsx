import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Calendar, ChevronRight, Star, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router-dom';
import { toast } from 'sonner@2.0.3';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Our Showroom',
    details: ['125 Craftsman Lane', 'Burlington, Vermont 05401', 'United States'],
    action: 'Get Directions'
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: ['Main: (555) 123-4567', 'Toll-Free: 1-800-WOODEN', 'Mon-Fri: 9AM-6PM EST'],
    action: 'Call Now'
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: ['General: hello@woodenwhisper.com', 'Custom Orders: custom@woodenwhisper.com', 'Support: support@woodenwhisper.com'],
    action: 'Send Email'
  },
  {
    icon: Clock,
    title: 'Business Hours',
    details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 4:00 PM', 'Sunday: Closed'],
    action: 'Schedule Visit'
  }
];

const departments = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'custom', label: 'Custom Furniture Design' },
  { value: 'consultation', label: 'Interior Design Consultation' },
  { value: 'restoration', label: 'Furniture Restoration' },
  { value: 'delivery', label: 'Delivery & Installation' },
  { value: 'support', label: 'Customer Support' },
  { value: 'wholesale', label: 'Wholesale Inquiries' }
];

const faqs = [
  {
    question: 'How long does custom furniture take?',
    answer: 'Custom pieces typically take 6-12 weeks depending on complexity and current queue. We\'ll provide a detailed timeline during consultation.'
  },
  {
    question: 'Do you offer delivery and installation?',
    answer: 'Yes! We provide white glove delivery and professional installation throughout New England and select areas nationwide.'
  },
  {
    question: 'What materials do you use?',
    answer: 'We exclusively use premium hardwoods sourced from sustainable forests, including oak, walnut, cherry, and maple.'
  },
  {
    question: 'Can you restore antique furniture?',
    answer: 'Absolutely! Our master craftspeople specialize in furniture restoration using traditional techniques and period-appropriate materials.'
  }
];

const testimonials = [
  {
    name: 'Jennifer Walsh',
    role: 'Homeowner',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b9db6d23?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    comment: 'The team was incredibly responsive and professional. Our custom dining set exceeded all expectations!'
  },
  {
    name: 'Robert Kim',
    role: 'Interior Designer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    comment: 'WoodenWhisper consistently delivers exceptional quality. I recommend them to all my clients.'
  }
];

export function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    subject: '',
    message: '',
    budget: '',
    timeline: '',
    newsletter: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('Message sent successfully! We\'ll get back to you within 24 hours.');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        department: '',
        subject: '',
        message: '',
        budget: '',
        timeline: '',
        newsletter: false
      });
    }, 2000);
  };

  return (
    <div className="bg-[#FEFEFE] min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-[#F5F1EB]/30 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-[#6B6B6B] hover:text-[#8B4513]">Home</Link>
            <ChevronRight className="w-4 h-4 text-[#6B6B6B]" />
            <span className="text-[#3A3A3A]">Contact</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="mb-6">Get in Touch</h1>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              Whether you're looking for custom furniture, design consultation, or have questions about our services, 
              we're here to help bring your vision to life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-[#F5F1EB] rounded-full mb-4 group-hover:bg-[#8B4513] group-hover:text-white transition-colors">
                    <info.icon className="w-6 h-6" />
                  </div>
                  <h3 className="mb-3">{info.title}</h3>
                  <div className="space-y-1 mb-4">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-sm text-[#6B6B6B]">{detail}</p>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="text-[#8B4513] border-[#8B4513] hover:bg-[#8B4513] hover:text-white">
                    {info.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#8B4513]" />
                  Send us a Message
                </CardTitle>
                <p className="text-[#6B6B6B]">
                  Tell us about your project and we'll get back to you within 24 hours with a personalized response.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        placeholder="John"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        placeholder="Doe"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="department">Department *</Label>
                    <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a department" />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((dept) => (
                          <SelectItem key={dept.value} value={dept.value}>
                            {dept.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      placeholder="Brief description of your inquiry"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="budget">Budget Range</Label>
                      <Select value={formData.budget} onValueChange={(value) => handleInputChange('budget', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-1000">Under $1,000</SelectItem>
                          <SelectItem value="1000-5000">$1,000 - $5,000</SelectItem>
                          <SelectItem value="5000-10000">$5,000 - $10,000</SelectItem>
                          <SelectItem value="10000-25000">$10,000 - $25,000</SelectItem>
                          <SelectItem value="over-25000">Over $25,000</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="timeline">Timeline</Label>
                      <Select value={formData.timeline} onValueChange={(value) => handleInputChange('timeline', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="When do you need this?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="asap">As soon as possible</SelectItem>
                          <SelectItem value="1-3-months">1-3 months</SelectItem>
                          <SelectItem value="3-6-months">3-6 months</SelectItem>
                          <SelectItem value="6-12-months">6-12 months</SelectItem>
                          <SelectItem value="flexible">Flexible timeline</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Tell us about your project, style preferences, dimensions, or any specific requirements..."
                      rows={6}
                      required
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="newsletter"
                      checked={formData.newsletter}
                      onCheckedChange={(checked) => handleInputChange('newsletter', checked as boolean)}
                    />
                    <Label htmlFor="newsletter" className="text-sm">
                      Subscribe to our newsletter for design tips and exclusive offers
                    </Label>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#8B4513] hover:bg-[#7A3F12] text-white h-12"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending Message...
                      </div>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Quick Contact */}
            <Card className="bg-[#F5F1EB]/50">
              <CardHeader>
                <CardTitle>Quick Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#8B4513]" />
                  <div>
                    <div className="font-medium">(555) 123-4567</div>
                    <div className="text-sm text-[#6B6B6B]">Mon-Fri 9AM-6PM EST</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#8B4513]" />
                  <div>
                    <div className="font-medium">hello@woodenwhisper.com</div>
                    <div className="text-sm text-[#6B6B6B]">24/7 email support</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#8B4513]" />
                  <div>
                    <div className="font-medium">Schedule a Visit</div>
                    <div className="text-sm text-[#6B6B6B]">Book showroom appointment</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b border-gray-100 last:border-b-0 pb-4 last:pb-0">
                    <h4 className="mb-2">{faq.question}</h4>
                    <p className="text-sm text-[#6B6B6B]">{faq.answer}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Testimonials */}
            <Card>
              <CardHeader>
                <CardTitle>What Our Clients Say</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {testimonials.map((testimonial, index) => (
                  <div key={index}>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm text-[#6B6B6B] mb-3 italic">"{testimonial.comment}"</p>
                    <div className="flex items-center gap-3">
                      <ImageWithFallback
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-medium text-sm">{testimonial.name}</div>
                        <div className="text-xs text-[#6B6B6B]">{testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <section className="py-16 bg-[#F5F1EB]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Visit Our Showroom</h2>
            <p className="text-xl text-[#6B6B6B] max-w-3xl mx-auto">
              Experience our craftsmanship in person at our Vermont showroom, where you can see, 
              touch, and appreciate the quality of our furniture.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Card>
                <CardContent className="p-8">
                  <h3 className="mb-6">Showroom Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <MapPin className="w-5 h-5 text-[#8B4513] mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-medium">Address</div>
                        <div className="text-[#6B6B6B]">
                          125 Craftsman Lane<br />
                          Burlington, Vermont 05401<br />
                          United States
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Clock className="w-5 h-5 text-[#8B4513] mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-medium">Hours</div>
                        <div className="text-[#6B6B6B]">
                          Monday - Friday: 9:00 AM - 6:00 PM<br />
                          Saturday: 10:00 AM - 4:00 PM<br />
                          Sunday: Closed
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <CheckCircle className="w-5 h-5 text-[#8B4513] mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-medium">What to Expect</div>
                        <div className="text-[#6B6B6B]">
                          • Full furniture collection display<br />
                          • Material and finish samples<br />
                          • Expert design consultations<br />
                          • Custom design workspace
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4 mt-8">
                    <Button className="bg-[#8B4513] hover:bg-[#7A3F12] text-white">
                      Get Directions
                    </Button>
                    <Button variant="outline" className="border-[#8B4513] text-[#8B4513]">
                      Schedule Visit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="relative h-96 bg-gray-200 rounded-xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250YWN0JTIwdXMlMjBvZmZpY2UlMjBtZWV0aW5nfGVufDF8fHx8MTc1Nzg0NTUxM3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="WoodenWhisper Showroom"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-white mb-2">WoodenWhisper Showroom</h3>
                <p className="text-white/90">Visit us to experience our craftsmanship firsthand</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}