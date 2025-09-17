import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Grid, List, Filter, SlidersHorizontal, Star, Heart, ShoppingCart, Eye } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { Slider } from '../components/ui/slider';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useApp } from '../contexts/AppContext';
import { toast } from 'sonner@2.0.3';
import { Product } from '../App';

// Category data with hero images and descriptions
const categoryData = {
  'living-room': {
    name: 'Living Room',
    hero: 'https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzU3NzkyNzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Transform your living space with our carefully curated collection of sofas, coffee tables, and entertainment centers designed for comfort and style.',
    subtitle: 'Create the perfect gathering space'
  },
  'bedroom': {
    name: 'Bedroom',
    hero: 'https://images.unsplash.com/photo-1680503146476-abb8c752e1f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWRyb29tJTIwZnVybml0dXJlJTIwZGVzaWdufGVufDF8fHx8MTc1Nzg0NTQ5NHww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Design your dream bedroom with our luxurious bed frames, nightstands, and wardrobes crafted for restful nights and peaceful mornings.',
    subtitle: 'Your personal sanctuary awaits'
  },
  'dining': {
    name: 'Dining',
    hero: 'https://images.unsplash.com/photo-1743793055775-3c07ab847ad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZGluaW5nJTIwcm9vbSUyMGZ1cm5pdHVyZXxlbnwxfHx8fDE3NTc3NDI1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Elevate your dining experience with our exquisite dining tables, chairs, and storage solutions perfect for family gatherings and entertaining.',
    subtitle: 'Where memories are made'
  },
  'office': {
    name: 'Office',
    hero: 'https://images.unsplash.com/photo-1750306957820-f778b67c4e13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBmdXJuaXR1cmUlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU3ODI4ODgyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Create an inspiring workspace with our professional desks, ergonomic chairs, and storage solutions designed for productivity and comfort.',
    subtitle: 'Work in style and comfort'
  },
  'outdoor': {
    name: 'Outdoor',
    hero: 'https://images.unsplash.com/photo-1753623714276-6a7b7218bdba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwcGF0aW8lMjBmdXJuaXR1cmUlMjBlbGVnYW50fGVufDF8fHx8MTc1Nzg0NTUwMnww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Extend your living space outdoors with our weather-resistant patio furniture, loungers, and dining sets built to withstand the elements.',
    subtitle: 'Enjoy the great outdoors in comfort'
  },
  'decor': {
    name: 'Decor',
    hero: 'https://images.unsplash.com/photo-1579381176012-405f0e448615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3IlMjBhY2Nlc3NvcmllcyUyMGx1eHVyeXxlbnwxfHx8fDE3NTc4NDU1MDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Complete your home with our carefully selected decorative accessories, lighting, and accent pieces that add personality to every room.',
    subtitle: 'The finishing touches that matter'
  }
};

// Mock products for each category
const categoryProducts: Record<string, Product[]> = {
  'living-room': [
    {
      id: 'lr-1',
      name: 'Modern Sectional Sofa',
      price: 2299,
      originalPrice: 2899,
      image: 'https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzU3NzkyNzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      hoverImage: 'https://images.unsplash.com/photo-1724026502211-ff953e813194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      images: ['https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzU3NzkyNzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080'],
      category: 'Living Room',
      material: 'Fabric & Oak',
      isNew: true,
      rating: 4.9,
      reviews: 156,
      description: 'Luxurious sectional sofa with premium fabric upholstery',
      specifications: { 'Material': 'Premium Fabric', 'Dimensions': '280x180x85cm', 'Weight': '65kg' },
      inStock: true
    },
    {
      id: 'lr-2',
      name: 'Glass Coffee Table',
      price: 899,
      image: 'https://images.unsplash.com/photo-1724026502211-ff953e813194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      hoverImage: 'https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzU3NzkyNzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      images: ['https://images.unsplash.com/photo-1724026502211-ff953e813194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080'],
      category: 'Living Room',
      material: 'Glass & Steel',
      rating: 4.7,
      reviews: 98,
      description: 'Contemporary glass coffee table with steel frame',
      specifications: { 'Material': 'Tempered Glass', 'Dimensions': '120x60x45cm', 'Weight': '25kg' },
      inStock: true
    }
  ],
  'bedroom': [
    {
      id: 'br-1',
      name: 'Platform Bed Frame',
      price: 1599,
      image: 'https://images.unsplash.com/photo-1680503146476-abb8c752e1f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWRyb29tJTIwZnVybml0dXJlJTIwZGVzaWdufGVufDF8fHx8MTc1Nzg0NTQ5NHww&ixlib=rb-4.1.0&q=80&w=1080',
      hoverImage: 'https://images.unsplash.com/photo-1583221742001-9ad88bf233ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBiZWRyb29tJTIwZnVybml0dXJlJTIwYmVkfGVufDF8fHx8MTc1Nzg0MzIwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      images: ['https://images.unsplash.com/photo-1680503146476-abb8c752e1f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWRyb29tJTIwZnVybml0dXJlJTIwZGVzaWdufGVufDF8fHx8MTc1Nzg0NTQ5NHww&ixlib=rb-4.1.0&q=80&w=1080'],
      category: 'Bedroom',
      material: 'Oak',
      isNew: true,
      rating: 4.8,
      reviews: 203,
      description: 'Minimalist platform bed frame with clean lines',
      specifications: { 'Material': 'Solid Oak', 'Dimensions': '160x200x40cm', 'Weight': '45kg' },
      inStock: true
    }
  ],
  'dining': [
    {
      id: 'dr-1',
      name: 'Extendable Dining Table',
      price: 1899,
      image: 'https://images.unsplash.com/photo-1743793055775-3c07ab847ad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZGluaW5nJTIwcm9vbSUyMGZ1cm5pdHVyZXxlbnwxfHx8fDE3NTc3NDI1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      hoverImage: 'https://images.unsplash.com/photo-1618108487640-249b7e29d73e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBkaW5pbmclMjBjaGFpcnMlMjBlbGVnYW50fGVufDF8fHx8MTc1Nzg0NDE1MHww&ixlib=rb-4.1.0&q=80&w=1080',
      images: ['https://images.unsplash.com/photo-1743793055775-3c07ab847ad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZGluaW5nJTIwcm9vbSUyMGZ1cm5pdHVyZXxlbnwxfHx8fDE3NTc3NDI1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080'],
      category: 'Dining',
      material: 'Walnut',
      rating: 4.7,
      reviews: 156,
      description: 'Elegant walnut dining table that extends for large gatherings',
      specifications: { 'Material': 'Solid Walnut', 'Dimensions': '180-240x90x75cm', 'Weight': '55kg' },
      inStock: true
    }
  ],
  'office': [
    {
      id: 'of-1',
      name: 'Executive Desk',
      price: 1199,
      image: 'https://images.unsplash.com/photo-1750306957820-f778b67c4e13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBmdXJuaXR1cmUlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU3ODI4ODgyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      hoverImage: 'https://images.unsplash.com/photo-1630283017751-76e1fbb14d91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NzgyNTE1OHww&ixlib=rb-4.1.0&q=80&w=1080',
      images: ['https://images.unsplash.com/photo-1750306957820-f778b67c4e13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBmdXJuaXR1cmUlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU3ODI4ODgyfDA&ixlib=rb-4.1.0&q=80&w=1080'],
      category: 'Office',
      material: 'Mahogany',
      rating: 4.8,
      reviews: 94,
      description: 'Professional mahogany desk with built-in storage',
      specifications: { 'Material': 'Mahogany Wood', 'Dimensions': '150x75x75cm', 'Weight': '40kg' },
      inStock: true
    }
  ],
  'outdoor': [
    {
      id: 'od-1',
      name: 'Teak Patio Set',
      price: 2399,
      image: 'https://images.unsplash.com/photo-1753623714276-6a7b7218bdba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwcGF0aW8lMjBmdXJuaXR1cmUlMjBlbGVnYW50fGVufDF8fHx8MTc1Nzg0NTUwMnww&ixlib=rb-4.1.0&q=80&w=1080',
      hoverImage: 'https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaXZpbmclMjByb29tJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzU3NzkyNzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      images: ['https://images.unsplash.com/photo-1753623714276-6a7b7218bdba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwcGF0aW8lMjBmdXJuaXR1cmUlMjBlbGVnYW50fGVufDF8fHx8MTc1Nzg0NTUwMnww&ixlib=rb-4.1.0&q=80&w=1080'],
      category: 'Outdoor',
      material: 'Teak',
      isNew: true,
      rating: 4.9,
      reviews: 127,
      description: 'Weather-resistant teak dining set for outdoor entertaining',
      specifications: { 'Material': 'Grade A Teak', 'Dimensions': '200x100x75cm', 'Weight': '85kg' },
      inStock: true
    }
  ],
  'decor': [
    {
      id: 'dc-1',
      name: 'Ceramic Vase Collection',
      price: 199,
      image: 'https://images.unsplash.com/photo-1579381176012-405f0e448615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3IlMjBhY2Nlc3NvcmllcyUyMGx1eHVyeXxlbnwxfHx8fDE3NTc4NDU1MDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      hoverImage: 'https://images.unsplash.com/photo-1740999541756-63b7dc936574?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBib29rc2hlbGYlMjBsaWJyYXJ5fGVufDF8fHx8MTc1Nzg0MzIxMnww&ixlib=rb-4.1.0&q=80&w=1080',
      images: ['https://images.unsplash.com/photo-1579381176012-405f0e448615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3IlMjBhY2Nlc3NvcmllcyUyMGx1eHVyeXxlbnwxfHx8fDE3NTc4NDU1MDR8MA&ixlib=rb-4.1.0&q=80&w=1080'],
      category: 'Decor',
      material: 'Ceramic',
      rating: 4.6,
      reviews: 89,
      description: 'Handcrafted ceramic vases in various sizes',
      specifications: { 'Material': 'Glazed Ceramic', 'Dimensions': 'Various', 'Weight': '2-5kg' },
      inStock: true
    }
  ]
};

export function CategoryPage() {
  const { categoryName } = useParams();
  const { addToCart, addToWishlist, addToComparison, isInWishlist, isInComparison } = useApp();
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [priceRange, setPriceRange] = useState([0, 3000]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  const category = categoryData[categoryName as keyof typeof categoryData];
  const products = categoryProducts[categoryName as keyof typeof categoryProducts] || [];

  const materials = ['Oak', 'Walnut', 'Mahogany', 'Teak', 'Fabric', 'Leather', 'Glass', 'Steel', 'Ceramic'];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const materialMatch = selectedMaterials.length === 0 || selectedMaterials.some(material => 
        product.material.toLowerCase().includes(material.toLowerCase())
      );
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
      return materialMatch && priceMatch;
    });
  }, [products, selectedMaterials, priceRange]);

  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
        default:
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      }
    });
  }, [filteredProducts, sortBy]);

  const handleMaterialChange = (material: string, checked: boolean) => {
    setSelectedMaterials(prev =>
      checked ? [...prev, material] : prev.filter(m => m !== material)
    );
  };

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    });
    toast.success(`${product.name} added to cart!`);
  };

  const handleAddToWishlist = (product: Product) => {
    if (!isInWishlist(product.id)) {
      addToWishlist(product);
      toast.success(`${product.name} added to wishlist!`);
    }
  };

  if (!category) {
    return (
      <div className="py-16 text-center">
        <h2 className="mb-4">Category not found</h2>
        <Link to="/shop">
          <Button>Browse All Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FEFEFE] min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-[#F5F1EB]/30 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-[#6B6B6B] hover:text-[#8B4513]">Home</Link>
            <ChevronRight className="w-4 h-4 text-[#6B6B6B]" />
            <Link to="/shop" className="text-[#6B6B6B] hover:text-[#8B4513]">Shop</Link>
            <ChevronRight className="w-4 h-4 text-[#6B6B6B]" />
            <span className="text-[#3A3A3A]">{category.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <ImageWithFallback
          src={category.hero}
          alt={category.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div className="text-white max-w-3xl mx-auto px-4">
            <h1 className="mb-4 text-white">{category.name}</h1>
            <p className="text-xl mb-2 text-white/90">{category.subtitle}</p>
            <p className="text-lg text-white/80">{category.description}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-[#F5F1EB]/50 rounded-xl p-6 space-y-6 sticky top-8">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-[#8B4513]" />
                <h3 className="font-serif text-[#3A3A3A]">Filters</h3>
              </div>

              <div>
                <h4 className="mb-3">Sort By</h4>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">New Arrivals</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <h4 className="mb-3">Price Range</h4>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={3000}
                  min={0}
                  step={100}
                  className="w-full"
                />
                <div className="flex justify-between mt-2 text-sm text-[#6B6B6B]">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>

              <div>
                <h4 className="mb-3">Material</h4>
                <div className="space-y-3">
                  {materials.map(material => (
                    <div key={material} className="flex items-center space-x-2">
                      <Checkbox
                        id={material}
                        checked={selectedMaterials.includes(material)}
                        onCheckedChange={(checked) => 
                          handleMaterialChange(material, checked as boolean)
                        }
                      />
                      <label htmlFor={material} className="text-[#3A3A3A] cursor-pointer text-sm">
                        {material}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Products Section */}
          <div className="lg:w-3/4">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <h2 className="text-[#3A3A3A]">{sortedProducts.length} Products</h2>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className={viewMode === 'grid' ? 'bg-[#8B4513] text-white' : ''}
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className={viewMode === 'list' ? 'bg-[#8B4513] text-white' : ''}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {sortedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="group cursor-pointer transform hover:scale-[1.02] transition-all duration-300"
                    onMouseEnter={() => setHoveredProduct(product.id)}
                    onMouseLeave={() => setHoveredProduct(null)}
                  >
                    <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500">
                      <div className="relative aspect-square overflow-hidden bg-[#F5F1EB]/20">
                        <ImageWithFallback
                          src={hoveredProduct === product.id ? product.hoverImage : product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                        />
                        
                        {product.isNew && (
                          <Badge className="absolute top-4 left-4 bg-[#8B4513] text-white">
                            New
                          </Badge>
                        )}
                        
                        {product.originalPrice && (
                          <Badge variant="destructive" className="absolute top-4 right-4">
                            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                          </Badge>
                        )}

                        {/* Quick Actions */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                          <div className="flex gap-2">
                            <Button
                              size="icon"
                              className="bg-white/90 hover:bg-white text-[#8B4513] shadow-lg"
                              onClick={() => handleAddToWishlist(product)}
                            >
                              <Heart className="w-4 h-4" />
                            </Button>
                            <Link to={`/product/${product.id}`}>
                              <Button size="icon" className="bg-white/90 hover:bg-white text-[#8B4513] shadow-lg">
                                <Eye className="w-4 h-4" />
                              </Button>
                            </Link>
                            <Button
                              size="icon"
                              className="bg-white/90 hover:bg-white text-[#8B4513] shadow-lg"
                              onClick={() => handleAddToCart(product)}
                            >
                              <ShoppingCart className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                      
                      <CardContent className="p-6">
                        <Link to={`/product/${product.id}`}>
                          <h3 className="mb-2 group-hover:text-[#8B4513] transition-colors">
                            {product.name}
                          </h3>
                        </Link>
                        <div className="flex items-center mb-3">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < Math.floor(product.rating)
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-[#6B6B6B] ml-2">
                            {product.rating} ({product.reviews})
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="text-xl font-semibold text-[#8B4513]">
                              ${product.price}
                            </span>
                            {product.originalPrice && (
                              <span className="text-sm text-[#6B6B6B] line-through">
                                ${product.originalPrice}
                              </span>
                            )}
                          </div>
                          <Button
                            size="sm"
                            onClick={() => handleAddToCart(product)}
                            className="bg-[#8B4513] hover:bg-[#7A3F12] text-white"
                          >
                            Add to Cart
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {sortedProducts.map((product) => (
                  <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                    <div className="flex">
                      <div className="w-48 h-48 flex-shrink-0">
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="flex-1 p-6">
                        <div className="flex justify-between h-full">
                          <div className="flex-1">
                            <Link to={`/product/${product.id}`}>
                              <h3 className="mb-2 hover:text-[#8B4513] transition-colors">
                                {product.name}
                              </h3>
                            </Link>
                            <div className="flex items-center mb-3">
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < Math.floor(product.rating)
                                        ? 'text-yellow-400 fill-current'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-[#6B6B6B] ml-2">
                                {product.rating} ({product.reviews} reviews)
                              </span>
                            </div>
                            <p className="text-[#6B6B6B] mb-4 line-clamp-2">{product.description}</p>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center space-x-2">
                                <span className="text-xl font-semibold text-[#8B4513]">
                                  ${product.price}
                                </span>
                                {product.originalPrice && (
                                  <span className="text-sm text-[#6B6B6B] line-through">
                                    ${product.originalPrice}
                                  </span>
                                )}
                              </div>
                              {product.isNew && (
                                <Badge className="bg-[#8B4513] text-white">New</Badge>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-col gap-2 ml-6">
                            <Button
                              onClick={() => handleAddToCart(product)}
                              className="bg-[#8B4513] hover:bg-[#7A3F12] text-white"
                            >
                              <ShoppingCart className="w-4 h-4 mr-2" />
                              Add to Cart
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => handleAddToWishlist(product)}
                            >
                              <Heart className="w-4 h-4 mr-2" />
                              Wishlist
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {sortedProducts.length === 0 && (
              <div className="text-center py-16">
                <h3 className="mb-4">No products found</h3>
                <p className="text-[#6B6B6B] mb-6">Try adjusting your filters to see more results.</p>
                <Button onClick={() => {
                  setSelectedMaterials([]);
                  setPriceRange([0, 3000]);
                }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}