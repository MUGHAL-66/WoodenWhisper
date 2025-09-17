import React, { useState } from 'react';
import { Heart, Eye, ShoppingCart, GitCompare, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Slider } from './ui/slider';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from '../contexts/AppContext';
import { Link } from 'react-router-dom';
import { Product } from '../App';
import { toast } from 'sonner@2.0.3';

const products: Product[] = [
  {
    id: '1',
    name: 'Elegant Oak Coffee Table',
    price: 899,
    originalPrice: 1199,
    image: "https://images.unsplash.com/photo-1724026502211-ff953e813194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    hoverImage: "https://images.unsplash.com/photo-1680503146454-0fe569cef4eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: ["https://images.unsplash.com/photo-1724026502211-ff953e813194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"],
    category: 'Living Room',
    material: 'Oak',
    isNew: true,
    rating: 4.8,
    reviews: 127,
    description: 'Handcrafted oak coffee table with minimalist design',
    specifications: { 'Material': 'Oak Wood', 'Dimensions': '120x60x45cm', 'Weight': '25kg' },
    inStock: true
  },
  {
    id: 'luxury-armchair',
    name: 'Heritage Leather Armchair',
    price: 1299,
    image: "https://images.unsplash.com/photo-1568115286680-d203e08a8be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmdXJuaXR1cmUlMjBhcm1jaGFpcnxlbnwxfHx8fDE3NTc4NDMyMDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    hoverImage: "https://images.unsplash.com/photo-1680503146454-0fe569cef4eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: ["https://images.unsplash.com/photo-1568115286680-d203e08a8be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmdXJuaXR1cmUlMjBhcm1jaGFpcnxlbnwxfHx8fDE3NTc4NDMyMDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"],
    category: 'Living Room',
    material: 'Leather',
    rating: 4.9,
    reviews: 89,
    description: 'Premium leather armchair with ergonomic design',
    specifications: { 'Material': 'Premium Leather', 'Dimensions': '85x80x95cm', 'Weight': '32kg' },
    inStock: true
  },
  {
    id: '3',
    name: 'Walnut Dining Table',
    price: 1899,
    image: "https://images.unsplash.com/photo-1618108487640-249b7e29d73e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBkaW5pbmclMjBjaGFpcnMlMjBlbGVnYW50fGVufDF8fHx8MTc1Nzg0NDE1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    hoverImage: "https://images.unsplash.com/photo-1724026502211-ff953e813194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: ["https://images.unsplash.com/photo-1618108487640-249b7e29d73e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBkaW5pbmclMjBjaGFpcnMlMjBlbGVnYW50fGVufDF8fHx8MTc1Nzg0NDE1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"],
    category: 'Dining',
    material: 'Walnut',
    rating: 4.7,
    reviews: 156,
    description: 'Solid walnut dining table for elegant dining experiences',
    specifications: { 'Material': 'Walnut Wood', 'Dimensions': '180x90x75cm', 'Weight': '45kg' },
    inStock: true
  },
  {
    id: '4',
    name: 'Modern Bed Frame',
    price: 1599,
    image: "https://images.unsplash.com/photo-1583221742001-9ad88bf233ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBiZWRyb29tJTIwZnVybml0dXJlJTIwYmVkfGVufDF8fHx8MTc1Nzg0MzIwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    hoverImage: "https://images.unsplash.com/photo-1568115286680-d203e08a8be6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmdXJuaXR1cmUlMjBhcm1jaGFpcnxlbnwxfHx8fDE3NTc4NDMyMDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: ["https://images.unsplash.com/photo-1583221742001-9ad88bf233ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBiZWRyb29tJTIwZnVybml0dXJlJTIwYmVkfGVufDF8fHx8MTc1Nzg0MzIwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"],
    category: 'Bedroom',
    material: 'Oak',
    isNew: true,
    rating: 4.6,
    reviews: 203,
    description: 'Contemporary oak bed frame with clean lines',
    specifications: { 'Material': 'Oak Wood', 'Dimensions': '160x200x40cm', 'Weight': '38kg' },
    inStock: true
  },
  {
    id: '5',
    name: 'Executive Office Desk',
    price: 1199,
    image: "https://images.unsplash.com/photo-1630283017751-76e1fbb14d91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NzgyNTE1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    hoverImage: "https://images.unsplash.com/photo-1740999541756-63b7dc936574?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBib29rc2hlbGYlMjBsaWJyYXJ5fGVufDF8fHx8MTc1Nzg0MzIxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: ["https://images.unsplash.com/photo-1630283017751-76e1fbb14d91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NzgyNTE1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"],
    category: 'Office',
    material: 'Mahogany',
    rating: 4.8,
    reviews: 94,
    description: 'Professional mahogany desk for productive workspaces',
    specifications: { 'Material': 'Mahogany Wood', 'Dimensions': '150x75x75cm', 'Weight': '35kg' },
    inStock: true
  },
  {
    id: '6',
    name: 'Wooden Bookshelf',
    price: 799,
    image: "https://images.unsplash.com/photo-1740999541756-63b7dc936574?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBib29rc2hlbGYlMjBsaWJyYXJ5fGVufDF8fHx8MTc1Nzg0MzIxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    hoverImage: "https://images.unsplash.com/photo-1630283017751-76e1fbb14d91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NzgyNTE1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: ["https://images.unsplash.com/photo-1740999541756-63b7dc936574?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBib29rc2hlbGYlMjBsaWJyYXJ5fGVufDF8fHx8MTc1Nzg0MzIxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"],
    category: 'Office',
    material: 'Pine',
    rating: 4.5,
    reviews: 67,
    description: 'Versatile pine bookshelf for organizing your collection',
    specifications: { 'Material': 'Pine Wood', 'Dimensions': '80x30x180cm', 'Weight': '28kg' },
    inStock: true
  }
];

export function ProductShowcase() {
  const { addToCart, addToWishlist, addToComparison, isInWishlist, isInComparison } = useApp();
  const [sortBy, setSortBy] = useState('newest');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  const categories = ['Living Room', 'Bedroom', 'Dining', 'Office'];
  const materials = ['Oak', 'Walnut', 'Mahogany', 'Pine', 'Leather'];

  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
    const materialMatch = selectedMaterials.length === 0 || selectedMaterials.includes(product.material);
    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
    return categoryMatch && materialMatch && priceMatch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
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

  const handleCategoryChange = (category: string, checked: boolean) => {
    setSelectedCategories(prev =>
      checked ? [...prev, category] : prev.filter(c => c !== category)
    );
  };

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
    } else {
      toast.info('Already in wishlist!');
    }
  };

  const handleAddToComparison = (product: Product) => {
    addToComparison(product);
    toast.success(`${product.name} added to comparison!`);
  };

  return (
    <section className="py-16 bg-[#FEFEFE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-[#3A3A3A] mb-4">
            Our Collection
          </h2>
          <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto">
            Handcrafted furniture pieces that bring warmth and elegance to your home
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-[#F5F1EB]/50 rounded-xl p-6 space-y-6 sticky top-8">
              <div>
                <h3 className="font-serif text-[#3A3A3A] mb-4">Sort By</h3>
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
                <h3 className="font-serif text-[#3A3A3A] mb-4">Category</h3>
                <div className="space-y-3">
                  {categories.map(category => (
                    <div key={category} className="flex items-center space-x-2">
                      <Checkbox
                        id={category}
                        checked={selectedCategories.includes(category)}
                        onCheckedChange={(checked) => 
                          handleCategoryChange(category, checked as boolean)
                        }
                      />
                      <label htmlFor={category} className="text-[#3A3A3A] cursor-pointer">
                        {category}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-[#3A3A3A] mb-4">Material</h3>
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
                      <label htmlFor={material} className="text-[#3A3A3A] cursor-pointer">
                        {material}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-[#3A3A3A] mb-4">Price Range</h3>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={2000}
                  min={0}
                  step={50}
                  className="w-full"
                />
                <div className="flex justify-between mt-2 text-sm text-[#6B6B6B]">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:w-3/4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedProducts.map((product) => (
                <div
                  key={product.id}
                  className="group cursor-pointer transform hover:scale-[1.02] transition-all duration-300"
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden relative">
                    <div className="relative aspect-square overflow-hidden bg-[#F5F1EB]/20">
                      <ImageWithFallback
                        src={hoveredProduct === product.id ? product.hoverImage : product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 ease-out"
                      />
                      
                      {/* Overlay gradient on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Badges */}
                      <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {product.isNew && (
                          <Badge className="bg-[#8B4513] text-white px-3 py-1 animate-pulse">
                            New
                          </Badge>
                        )}
                        {product.originalPrice && (
                          <Badge variant="destructive" className="px-2 py-1">
                            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                          </Badge>
                        )}
                      </div>
                      
                      {/* Quick Action Buttons */}
                      <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                        <Button 
                          size="icon" 
                          variant="secondary" 
                          className={`bg-white/95 hover:bg-white shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 ${
                            isInWishlist(product.id) ? 'text-red-500 bg-red-50' : ''
                          }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToWishlist(product);
                          }}
                        >
                          <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                        </Button>
                        <Link to={`/product/${product.id}`}>
                          <Button size="icon" variant="secondary" className="bg-white/95 hover:bg-white shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button 
                          size="icon" 
                          variant="secondary" 
                          className={`bg-white/95 hover:bg-white shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 ${
                            isInComparison(product.id) ? 'text-blue-500 bg-blue-50' : ''
                          }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToComparison(product);
                          }}
                        >
                          <GitCompare className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Quick Add to Cart Button */}
                      <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(product);
                          }}
                          className="w-full bg-[#8B4513] hover:bg-[#7A3F12] text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Quick Add
                        </Button>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <Link to={`/product/${product.id}`}>
                        <h3 className="text-lg font-serif text-[#3A3A3A] mb-2 group-hover:text-[#8B4513] transition-colors duration-200">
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
                          className="bg-[#8B4513] hover:bg-[#7A3F12] text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}