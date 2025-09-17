import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingCart, Menu, X, User, ChevronDown, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { useApp } from '../contexts/AppContext';

export function Navigation() {
  const { 
    cartItemCount, 
    setIsCartOpen, 
    wishlistItems, 
    searchQuery, 
    setSearchQuery, 
    isSearchOpen, 
    setIsSearchOpen,
    user,
    logout,
    isAuthenticated
  } = useApp();
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();

  const categories = [
    'Living Room',
    'Bedroom', 
    'Dining',
    'Office',
    'Outdoor',
    'Decor'
  ];

  // Focus search input when search opens
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (!isSearchOpen) {
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      <nav className="bg-[#FEFEFE] shadow-sm border-b border-[#F5F1EB] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-serif text-[#8B4513] font-semibold hover:text-[#7A3F12] transition-colors">
                WoodenWhisper
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              <Link
                to="/"
                className={`text-[#3A3A3A] hover:text-[#8B4513] transition-colors duration-200 font-medium ${
                  location.pathname === '/' ? 'text-[#8B4513]' : ''
                }`}
              >
                Home
              </Link>
              <Link
                to="/shop"
                className={`text-[#3A3A3A] hover:text-[#8B4513] transition-colors duration-200 font-medium ${
                  location.pathname === '/shop' ? 'text-[#8B4513]' : ''
                }`}
              >
                Shop
              </Link>
              
              {/* Categories Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsCategoriesOpen(true)}
                onMouseLeave={() => setIsCategoriesOpen(false)}
              >
                <button className="flex items-center text-[#3A3A3A] hover:text-[#8B4513] transition-colors duration-200 font-medium">
                  Categories
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                {isCategoriesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-[#F5F1EB] py-2 z-50">
                    {categories.map((category) => (
                      <Link
                        key={category}
                        to={`/category/${category.toLowerCase().replace(' ', '-')}`}
                        className="block px-4 py-2 text-[#3A3A3A] hover:text-[#8B4513] hover:bg-[#F5F1EB]/50 transition-colors"
                      >
                        {category}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/about"
                className={`text-[#3A3A3A] hover:text-[#8B4513] transition-colors duration-200 font-medium ${
                  location.pathname === '/about' ? 'text-[#8B4513]' : ''
                }`}
              >
                About
              </Link>
              <Link
                to="/services"
                className={`text-[#3A3A3A] hover:text-[#8B4513] transition-colors duration-200 font-medium ${
                  location.pathname === '/services' ? 'text-[#8B4513]' : ''
                }`}
              >
                Services
              </Link>
              <Link
                to="/blog"
                className={`text-[#3A3A3A] hover:text-[#8B4513] transition-colors duration-200 font-medium ${
                  location.pathname === '/blog' ? 'text-[#8B4513]' : ''
                }`}
              >
                Blog
              </Link>
              <Link
                to="/contact"
                className={`text-[#3A3A3A] hover:text-[#8B4513] transition-colors duration-200 font-medium ${
                  location.pathname === '/contact' ? 'text-[#8B4513]' : ''
                }`}
              >
                Contact
              </Link>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-2">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-[#3A3A3A] hover:text-[#8B4513]"
                onClick={toggleSearch}
              >
                <Search className="h-5 w-5" />
              </Button>
              
              <Link to="/wishlist">
                <Button variant="ghost" size="icon" className="text-[#3A3A3A] hover:text-[#8B4513] relative">
                  <Heart className="h-5 w-5" />
                  {wishlistItems.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-[#8B4513] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {wishlistItems.length}
                    </span>
                  )}
                </Button>
              </Link>

              <Button 
                variant="ghost" 
                size="icon" 
                className="text-[#3A3A3A] hover:text-[#8B4513] relative"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#8B4513] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </Button>

              {/* User Menu */}
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-[#3A3A3A] hover:text-[#8B4513]">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.avatar} />
                        <AvatarFallback className="bg-[#F5F1EB] text-[#8B4513]">
                          {user?.name?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-3 py-2">
                      <p className="text-sm font-medium">{user?.name}</p>
                      <p className="text-xs text-[#6B6B6B]">{user?.email}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/profile" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/wishlist" className="cursor-pointer">
                        <Heart className="mr-2 h-4 w-4" />
                        Wishlist
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600">
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link to="/login">
                  <Button variant="ghost" size="icon" className="text-[#3A3A3A] hover:text-[#8B4513]">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
              )}
              
              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-[#3A3A3A] hover:text-[#8B4513]"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden border-t border-[#F5F1EB] bg-[#FEFEFE]">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <Link to="/" className="block px-3 py-2 text-[#3A3A3A] hover:text-[#8B4513] transition-colors duration-200 font-medium">
                  Home
                </Link>
                <Link to="/shop" className="block px-3 py-2 text-[#3A3A3A] hover:text-[#8B4513] transition-colors duration-200 font-medium">
                  Shop
                </Link>
                {categories.map((category) => (
                  <Link 
                    key={category}
                    to={`/category/${category.toLowerCase().replace(' ', '-')}`} 
                    className="block px-6 py-2 text-[#6B6B6B] hover:text-[#8B4513] transition-colors duration-200"
                  >
                    {category}
                  </Link>
                ))}
                <Link to="/about" className="block px-3 py-2 text-[#3A3A3A] hover:text-[#8B4513] transition-colors duration-200 font-medium">
                  About
                </Link>
                <Link to="/services" className="block px-3 py-2 text-[#3A3A3A] hover:text-[#8B4513] transition-colors duration-200 font-medium">
                  Services
                </Link>
                <Link to="/blog" className="block px-3 py-2 text-[#3A3A3A] hover:text-[#8B4513] transition-colors duration-200 font-medium">
                  Blog
                </Link>
                <Link to="/contact" className="block px-3 py-2 text-[#3A3A3A] hover:text-[#8B4513] transition-colors duration-200 font-medium">
                  Contact
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Expandable Search Bar */}
      {isSearchOpen && (
        <div className="bg-[#FEFEFE] border-b border-[#F5F1EB] shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="relative">
              <Input
                ref={searchInputRef}
                type="text"
                placeholder="Search for furniture, categories, or styles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-lg border-2 border-[#F5F1EB] focus:border-[#8B4513] rounded-xl"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B6B6B]" />
              {searchQuery && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-[#F5F1EB] p-4 z-50">
                  <p className="text-[#6B6B6B] text-sm mb-2">Search suggestions:</p>
                  <div className="space-y-2">
                    <div className="text-[#3A3A3A] hover:text-[#8B4513] cursor-pointer">Oak dining table</div>
                    <div className="text-[#3A3A3A] hover:text-[#8B4513] cursor-pointer">Leather sofa</div>
                    <div className="text-[#3A3A3A] hover:text-[#8B4513] cursor-pointer">Modern bed frame</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}