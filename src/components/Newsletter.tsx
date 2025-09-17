import React, { useState } from 'react';
import { Mail, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      // Reset after 3 seconds
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1650091507687-5ea34d80e674?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwaG9tZSUyMGludGVyaW9yJTIwbGl2aW5nJTIwcm9vbXxlbnwxfHx8fDE3NTc4NDMyMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Cozy home interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#3A3A3A]/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="bg-[#8B4513] rounded-full p-4">
              <Mail className="h-8 w-8 text-white" />
            </div>
          </div>
          
          <h2 className="text-4xl font-serif text-[#3A3A3A] mb-4">
            Stay in Touch
          </h2>
          <p className="text-lg text-[#6B6B6B] mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about new collections, 
            exclusive offers, and design inspiration for your home.
          </p>

          {!isSubscribed ? (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-[#F5F1EB]/50 border-[#F5F1EB] focus:border-[#8B4513] text-[#3A3A3A] placeholder:text-[#6B6B6B]"
                  required
                />
                <Button
                  type="submit"
                  size="lg"
                  className="bg-[#8B4513] hover:bg-[#7A3F12] text-white px-8 whitespace-nowrap"
                >
                  Subscribe
                </Button>
              </div>
              <p className="text-sm text-[#6B6B6B] mt-3">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          ) : (
            <div className="max-w-md mx-auto">
              <div className="flex items-center justify-center space-x-2 text-green-600 mb-4">
                <Check className="h-6 w-6" />
                <span className="text-lg font-medium">Successfully subscribed!</span>
              </div>
              <p className="text-[#6B6B6B]">
                Thank you for joining our community. You'll hear from us soon!
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}