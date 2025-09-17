import React from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  const quickLinks = [
    { name: 'Shop', href: '#' },
    { name: 'About Us', href: '#' },
    { name: 'Contact', href: '#' },
    { name: 'FAQ', href: '#' },
  ];

  const policies = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Shipping Policy', href: '#' },
    { name: 'Return Policy', href: '#' },
  ];

  const categories = [
    { name: 'Living Room', href: '#' },
    { name: 'Bedroom', href: '#' },
    { name: 'Dining Room', href: '#' },
    { name: 'Office', href: '#' },
  ];

  return (
    <footer className="bg-[#3A3A3A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-serif text-[#F5F1EB] mb-4">
              WoodenWhisper
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Crafting beautiful, sustainable furniture that brings warmth and elegance to your home. 
              Every piece tells a story of quality and care.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-[#8B4513] hover:bg-[#7A3F12] p-2 rounded-full transition-colors duration-200"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-[#8B4513] hover:bg-[#7A3F12] p-2 rounded-full transition-colors duration-200"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-[#8B4513] hover:bg-[#7A3F12] p-2 rounded-full transition-colors duration-200"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-[#F5F1EB] mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-[#F5F1EB] transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif text-lg text-[#F5F1EB] mb-4">Categories</h4>
            <ul className="space-y-3">
              {categories.map((category) => (
                <li key={category.name}>
                  <a
                    href={category.href}
                    className="text-gray-300 hover:text-[#F5F1EB] transition-colors duration-200"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-serif text-lg text-[#F5F1EB] mb-4">Policies</h4>
            <ul className="space-y-3">
              {policies.map((policy) => (
                <li key={policy.name}>
                  <a
                    href={policy.href}
                    className="text-gray-300 hover:text-[#F5F1EB] transition-colors duration-200"
                  >
                    {policy.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 WoodenWhisper – Crafted with Care.
          </p>
          <div className="text-gray-400 text-sm">
            <span>Made with </span>
            <span className="text-red-400">♥</span>
            <span> for beautiful homes</span>
          </div>
        </div>
      </div>
    </footer>
  );
}