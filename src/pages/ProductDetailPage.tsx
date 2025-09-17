import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Heart, ShoppingCart, RotateCcw, Star, ChevronLeft, ChevronRight, Plus, Minus, Share, ArrowLeft, Truck, Shield, RefreshCw } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Separator } from '../components/ui/separator';
import { toast } from 'sonner@2.0.3';

// Mock product data - in real app this would come from API
const mockProducts: any = {
  'luxury-armchair': {
    id: 'luxury-armchair',
    name: 'Heritage Leather Armchair',
    price: 1299,
    originalPrice: 1499,
    images: [
      'https://images.unsplash.com/photo-1646061142491-fc141798ba14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3b29kZW4lMjBmdXJuaXR1cmUlMjBhcm1jaGFpciUyMGRldGFpbHxlbnwxfHx8fDE3NTc4NDQ4NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1646006409274-9232106fc9d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBmdXJuaXR1cmUlMjBkaWZmZXJlbnQlMjBhbmdsZXN8ZW58MXx8fHwxNzU3ODQ0ODQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1644057501622-dfa7dd26dbfb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWRyb29tJTIwZnVybml0dXJlJTIwZGV0YWlsc3xlbnwxfHx8fDE3NTc4NDQ4NDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1729603369774-23019dbf6c9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvYWslMjBkaW5pbmclMjB0YWJsZSUyMGNyYWZ0c21hbnNoaXB8ZW58MXx8fHwxNzU3ODQ0ODUxfDA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    image: 'https://images.unsplash.com/photo-1646061142491-fc141798ba14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3b29kZW4lMjBmdXJuaXR1cmUlMjBhcm1jaGFpciUyMGRldGFpbHxlbnwxfHx8fDE3NTc4NDQ4NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    hoverImage: 'https://images.unsplash.com/photo-1646006409274-9232106fc9d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHh3b29kZW4lMjBmdXJuaXR1cmUlMjBkaWZmZXJlbnQlMjBhbmdsZXN8ZW58MXx8fHwxNzU3ODQ0ODQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Living Room',
    material: 'Premium Leather & Oak',
    isNew: true,
    rating: 4.8,
    reviews: 127,
    inStock: true,
    stockCount: 12,
    description: 'Handcrafted with the finest premium leather and solid oak frame, this Heritage Armchair represents the pinnacle of luxury furniture design. Each piece is meticulously crafted by skilled artisans, ensuring unparalleled comfort and timeless elegance that will grace your home for generations.',
    specifications: {
      'Dimensions': '32" W x 34" D x 42" H',
      'Seat Height': '18"',
      'Weight': '85 lbs',
      'Materials': 'Top-grain leather, Solid oak frame',
      'Finish': 'Hand-rubbed oil finish',
      'Origin': 'Made in USA',
      'Warranty': '10 years frame, 5 years leather'
    },
    features: [
      'Hand-selected top-grain leather',
      'Kiln-dried solid oak construction',
      'Eight-way hand-tied spring suspension',
      'Down-wrapped cushions',
      'Brass nail head detailing',
      'Lifetime frame warranty'
    ],
    reviews: [
      {
        id: 1,
        user: 'Sarah M.',
        rating: 5,
        comment: 'Absolutely stunning piece! The craftsmanship is exceptional and it\'s incredibly comfortable.',
        date: '2024-01-15',
        verified: true
      },
      {
        id: 2,
        user: 'Michael R.',
        rating: 5,
        comment: 'Worth every penny. The leather quality is outstanding and the frame feels incredibly solid.',
        date: '2024-01-12',
        verified: true
      },
      {
        id: 3,
        user: 'Jennifer L.',
        rating: 4,
        comment: 'Beautiful chair that matches perfectly with our decor. Delivery was smooth and professional.',
        date: '2024-01-08',
        verified: true
      }
    ]
  }
};

export function ProductDetailPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart, addToWishlist, isInWishlist, addToComparison } = useApp();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [is360View, setIs360View] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);

  const product = mockProducts[productId || ''];

  useEffect(() => {
    if (!product) {
      // In real app, you might want to fetch the product or show 404
      navigate('/shop');
    }
  }, [product, navigate]);

  if (!product) {
    return (
      <div className="py-16 text-center">
        <h2 className="mb-4">Product not found</h2>
        <Button onClick={() => navigate('/shop')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Shop
        </Button>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const previousImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image
      });
    }
    toast.success(`${quantity} item(s) added to cart!`);
  };

  const handleAddToWishlist = () => {
    if (!isInWishlist(product.id)) {
      addToWishlist(product);
      toast.success('Added to wishlist!');
    } else {
      toast.info('Already in wishlist!');
    }
  };

  const handleAddToComparison = () => {
    addToComparison(product);
    toast.success('Added to comparison!');
  };

  const handle360Start = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart(e.clientX);
  };

  const handle360Move = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStart;
    setRotation(prev => prev + deltaX * 0.5);
    setDragStart(e.clientX);
  };

  const handle360End = () => {
    setIsDragging(false);
  };

  const currentImage = is360View ? product.images[currentImageIndex] : product.images[currentImageIndex];

  return (
    <div className="py-8 bg-[#FEFEFE] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 mb-8 text-sm">
          <button onClick={() => navigate('/')} className="text-[#6B6B6B] hover:text-[#8B4513]">Home</button>
          <span className="text-[#6B6B6B]">/</span>
          <button onClick={() => navigate('/shop')} className="text-[#6B6B6B] hover:text-[#8B4513]">Shop</button>
          <span className="text-[#6B6B6B]">/</span>
          <button onClick={() => navigate(`/category/${product.category.toLowerCase().replace(' ', '-')}`)} className="text-[#6B6B6B] hover:text-[#8B4513]">{product.category}</button>
          <span className="text-[#6B6B6B]">/</span>
          <span className="text-[#3A3A3A]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images - 360° Viewer */}
          <div className="space-y-4">
            <div className="relative bg-[#F5F1EB] rounded-xl overflow-hidden group">
              <div 
                className="aspect-square relative cursor-pointer"
                onMouseDown={is360View ? handle360Start : undefined}
                onMouseMove={is360View ? handle360Move : undefined}
                onMouseUp={is360View ? handle360End : undefined}
                onMouseLeave={is360View ? handle360End : undefined}
              >
                <img
                  src={currentImage}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300"
                  style={is360View ? { transform: `rotateY(${rotation}deg)` } : {}}
                />
                
                {/* Image Navigation */}
                {!is360View && (
                  <>
                    <button
                      onClick={previousImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {/* 360° Toggle */}
                <button
                  onClick={() => setIs360View(!is360View)}
                  className={`absolute top-4 right-4 p-2 rounded-full transition-all ${is360View ? 'bg-[#8B4513] text-white' : 'bg-white/80 hover:bg-white'}`}
                >
                  <RotateCcw className="w-5 h-5" />
                </button>

                {/* New Badge */}
                {product.isNew && (
                  <Badge className="absolute top-4 left-4 bg-[#8B4513] text-white">
                    New
                  </Badge>
                )}
              </div>

              {/* 360° Instructions */}
              {is360View && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
                  Drag to rotate 360°
                </div>
              )}
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    currentImageIndex === index ? 'border-[#8B4513]' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-[#6B6B6B]">{product.category}</span>
                {product.isNew && <Badge variant="secondary">New Arrival</Badge>}
              </div>
              
              <h1 className="mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-[#6B6B6B]">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-serif text-[#8B4513]">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-xl text-[#6B6B6B] line-through">${product.originalPrice}</span>
                  )}
                </div>
                {product.originalPrice && (
                  <Badge variant="destructive">
                    Save ${product.originalPrice - product.price}
                  </Badge>
                )}
              </div>

              <p className="text-[#6B6B6B] mb-6">{product.description}</p>

              {/* Stock Status */}
              <div className="flex items-center gap-2 mb-6">
                <div className={`w-3 h-3 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`} />
                <span className="text-sm">
                  {product.inStock ? `In Stock (${product.stockCount} available)` : 'Out of Stock'}
                </span>
              </div>
            </div>

            {/* Quantity and Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-200 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-50"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 min-w-[60px] text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                    className="p-2 hover:bg-gray-50"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                <Button 
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1 bg-[#8B4513] hover:bg-[#7A3D0F] text-white"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={handleAddToWishlist}
                  className="flex-1 border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white"
                >
                  <Heart className={`w-4 h-4 mr-2 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                  Wishlist
                </Button>
                <Button
                  variant="outline"
                  onClick={handleAddToComparison}
                  className="flex-1"
                >
                  Compare
                </Button>
                <Button variant="outline" size="icon">
                  <Share className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Product Features */}
            <div className="border-t pt-6">
              <h3 className="mb-3">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-center text-sm text-[#6B6B6B]">
                    <div className="w-1.5 h-1.5 bg-[#8B4513] rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center">
                <Truck className="w-6 h-6 mx-auto mb-2 text-[#8B4513]" />
                <p className="text-xs text-[#6B6B6B]">Free Shipping</p>
              </div>
              <div className="text-center">
                <Shield className="w-6 h-6 mx-auto mb-2 text-[#8B4513]" />
                <p className="text-xs text-[#6B6B6B]">10 Year Warranty</p>
              </div>
              <div className="text-center">
                <RefreshCw className="w-6 h-6 mx-auto mb-2 text-[#8B4513]" />
                <p className="text-xs text-[#6B6B6B]">30 Day Returns</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({product.reviews.length})</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="mt-8">
            <div className="prose max-w-none">
              <p className="text-[#6B6B6B] leading-relaxed">
                {product.description}
              </p>
              <Separator className="my-6" />
              <h3>Craftsmanship & Materials</h3>
              <p className="text-[#6B6B6B] leading-relaxed">
                Each Heritage Armchair is meticulously handcrafted by skilled artisans using traditional woodworking techniques passed down through generations. The solid oak frame is kiln-dried to prevent warping and cracking, while the premium top-grain leather is carefully selected for its exceptional quality and natural character.
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="specifications" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between py-3 border-b border-gray-200">
                  <span className="font-medium text-[#3A3A3A]">{key}</span>
                  <span className="text-[#6B6B6B]">{value}</span>
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-3xl font-serif text-[#8B4513]">{product.rating}</div>
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-[#6B6B6B]">Based on {product.reviews.length} reviews</p>
                  </div>
                </div>
                <Button variant="outline">Write Review</Button>
              </div>
              
              <Separator />
              
              <div className="space-y-6">
                {product.reviews.map((review: any) => (
                  <div key={review.id} className="border-b border-gray-100 pb-6 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="font-medium text-[#3A3A3A]">{review.user}</div>
                        {review.verified && (
                          <Badge variant="secondary" className="text-xs">Verified Purchase</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-[#6B6B6B]">{review.date}</span>
                      </div>
                    </div>
                    <p className="text-[#6B6B6B]">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}