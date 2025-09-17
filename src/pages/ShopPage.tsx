import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingCart, GitCompare, Filter, Grid3X3, LayoutGrid, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { Slider } from '../components/ui/slider';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useApp } from '../contexts/AppContext';
import { Product } from '../App';

// Extended product data for shop page
const shopProducts: Product[] = [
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
    id: '2',
    name: 'Luxury Leather Armchair',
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
    name: 'Walnut Dining Chairs Set',
    price: 1899,
    image: "https://images.unsplash.com/photo-1618108487640-249b7e29d73e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBkaW5pbmclMjBjaGFpcnMlMjBlbGVnYW50fGVufDF8fHx8MTc1Nzg0NDE1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    hoverImage: "https://images.unsplash.com/photo-1724026502211-ff953e813194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjb2ZmZWUlMjB0YWJsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzU3ODQzMjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: ["https://images.unsplash.com/photo-1618108487640-249b7e29d73e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBkaW5pbmclMjBjaGFpcnMlMjBlbGVnYW50fGVufDF8fHx8MTc1Nzg0NDE1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"],
    category: 'Dining',
    material: 'Walnut',
    rating: 4.7,
    reviews: 156,
    description: 'Set of 4 walnut dining chairs with contemporary design',
    specifications: { 'Material': 'Walnut Wood', 'Dimensions': '45x50x82cm each', 'Weight': '8kg each' },
    inStock: true
  },
  // Add more products...
  {
    id: '4',
    name: 'Modern Wooden Dresser',
    price: 1599,
    image: "https://images.unsplash.com/photo-1740446565492-2fdea9b4eef8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b29kZW4lMjBkcmVzc2VyJTIwYmVkcm9vbXxlbnwxfHx8fDE3NTc4NDQxNTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    hoverImage: "https://images.unsplash.com/photo-1583221742001-9ad88bf233ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBiZWRyb29tJTIwZnVybml0dXJlJTIwYmVkfGVufDF8fHx8MTc1Nzg0MzIwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: ["https://images.unsplash.com/photo-1740446565492-2fdea9b4eef8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b29kZW4lMjBkcmVzc2VyJTIwYmVkcm9vbXxlbnwxfHx8fDE3NTc4NDQxNTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"],
    category: 'Bedroom',
    material: 'Oak',
    isNew: true,
    rating: 4.6,
    reviews: 203,
    description: 'Contemporary oak dresser with ample storage',
    specifications: { 'Material': 'Oak Wood', 'Dimensions': '120x40x85cm', 'Weight': '35kg' },
    inStock: true
  }
];

export function ShopPage() {
  const { addToCart, addToWishlist, addToComparison, isInWishlist, isInComparison } = useApp();
  
  const [sortBy, setSortBy] = useState('newest');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const [gridSize, setGridSize] = useState(3);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const categories = ['Living Room', 'Bedroom', 'Dining', 'Office', 'Outdoor', 'Decor'];
  const materials = ['Oak', 'Walnut', 'Mahogany', 'Pine', 'Leather', 'Metal'];

  // Filter and sort products
  const filteredProducts = shopProducts.filter(product => {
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
      case 'popularity':
        return b.reviews - a.reviews;
      case 'newest':
      default:
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = sortedProducts.slice(startIndex, startIndex + itemsPerPage);

  const handleCategoryChange = (category: string, checked: boolean) => {
    setSelectedCategories(prev =>
      checked ? [...prev, category] : prev.filter(c => c !== category)
    );
    setCurrentPage(1);
  };

  const handleMaterialChange = (material: string, checked: boolean) => {
    setSelectedMaterials(prev =>
      checked ? [...prev, material] : prev.filter(m => m !== material)
    );
    setCurrentPage(1);
  };

  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-3 lg:grid-cols-4'
  };

  return (
    <div className="py-8 bg-[#FEFEFE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-serif text-[#3A3A3A] mb-4">Shop All Furniture</h1>
          <p className="text-lg text-[#6B6B6B]">
            Discover our complete collection of handcrafted furniture pieces
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 gap-4">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden border-[#F5F1EB] hover:bg-[#F5F1EB]"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <p className="text-[#6B6B6B]">
              Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, sortedProducts.length)} of {sortedProducts.length} products
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Grid Size Selector */}
            <div className="hidden md:flex items-center border border-[#F5F1EB] rounded-lg p-1">
              <Button
                variant={gridSize === 2 ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setGridSize(2)}
                className={gridSize === 2 ? 'bg-[#8B4513] hover:bg-[#7A3F12]' : ''}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                variant={gridSize === 3 ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setGridSize(3)}
                className={gridSize === 3 ? 'bg-[#8B4513] hover:bg-[#7A3F12]' : ''}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={gridSize === 4 ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setGridSize(4)}
                className={gridSize === 4 ? 'bg-[#8B4513] hover:bg-[#7A3F12]' : ''}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
            </div>

            {/* Sort Dropdown */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48 border-[#F5F1EB]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">New Arrivals</SelectItem>
                <SelectItem value="popularity">Most Popular</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-80 shrink-0`}>
            <div className="bg-[#F5F1EB]/30 rounded-xl p-6 space-y-6 sticky top-24">
              <div>
                <h3 className="font-serif text-[#3A3A3A] mb-4">Categories</h3>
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
                <h3 className="font-serif text-[#3A3A3A] mb-4">Materials</h3>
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
          <div className="flex-1">
            <div className={`grid gap-8 ${gridCols[gridSize as keyof typeof gridCols]}`}>
              {currentProducts.map((product) => (
                <div
                  key={product.id}
                  className="group cursor-pointer"
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div className="relative aspect-square overflow-hidden">
                      <ImageWithFallback
                        src={hoveredProduct === product.id ? product.hoverImage : product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      
                      {product.isNew && (
                        <span className="absolute top-4 left-4 bg-[#8B4513] text-white px-3 py-1 rounded-full text-sm font-medium">
                          New
                        </span>
                      )}
                      
                      {/* Action Buttons */}
                      <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <Button 
                          size="icon" 
                          variant="secondary" 
                          className={`bg-white/90 hover:bg-white shadow-lg ${
                            isInWishlist(product.id) ? 'text-red-500' : ''
                          }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            addToWishlist(product);
                          }}
                        >
                          <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                        </Button>
                        <Link to={`/product/${product.id}`}>
                          <Button size="icon" variant="secondary" className="bg-white/90 hover:bg-white shadow-lg">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button 
                          size="icon" 
                          variant="secondary" 
                          className={`bg-white/90 hover:bg-white shadow-lg ${
                            isInComparison(product.id) ? 'text-blue-500' : ''
                          }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            addToComparison(product);
                          }}
                        >
                          <GitCompare className="h-4 w-4" />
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
                            <span
                              key={i}
                              className={`text-sm ${
                                i < Math.floor(product.rating)
                                  ? 'text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <span className="text-sm text-[#6B6B6B] ml-2">({product.reviews})</span>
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
                          onClick={() => addToCart({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.image
                          })}
                          className="bg-[#8B4513] hover:bg-[#7A3F12] text-white"
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center space-x-2 mt-12">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="border-[#F5F1EB] hover:bg-[#F5F1EB]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                
                {[...Array(totalPages)].map((_, i) => (
                  <Button
                    key={i + 1}
                    variant={currentPage === i + 1 ? 'default' : 'outline'}
                    onClick={() => setCurrentPage(i + 1)}
                    className={
                      currentPage === i + 1
                        ? 'bg-[#8B4513] hover:bg-[#7A3F12]'
                        : 'border-[#F5F1EB] hover:bg-[#F5F1EB]'
                    }
                  >
                    {i + 1}
                  </Button>
                ))}
                
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="border-[#F5F1EB] hover:bg-[#F5F1EB]"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}