import React from 'react';
import { Link } from 'react-router-dom';
import { GitCompare, ShoppingCart, X, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useApp } from '../contexts/AppContext';

export function ComparisonPage() {
  const { comparisonItems, removeFromComparison, addToCart, clearComparison } = useApp();
  
  return (
    <div className="py-8 bg-[#FEFEFE] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-serif text-[#3A3A3A] mb-4">
              Product Comparison
            </h1>
            <p className="text-lg text-[#6B6B6B]">
              Compare up to 3 products side by side
            </p>
          </div>
          {comparisonItems.length > 0 && (
            <Button 
              variant="outline" 
              onClick={clearComparison}
              className="border-[#F5F1EB] hover:bg-[#F5F1EB]"
            >
              Clear All
            </Button>
          )}
        </div>

        {comparisonItems.length === 0 ? (
          <div className="text-center py-16">
            <GitCompare className="h-24 w-24 text-[#F5F1EB] mx-auto mb-6" />
            <h2 className="text-2xl font-serif text-[#3A3A3A] mb-4">
              No products to compare
            </h2>
            <p className="text-[#6B6B6B] mb-6">
              Add products from the shop to compare their features
            </p>
            <Link to="/shop">
              <Button className="bg-[#8B4513] hover:bg-[#7A3F12] text-white">
                Browse Products
              </Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {comparisonItems.map((item) => (
                  <div key={item.id} className="bg-white rounded-xl shadow-md relative">
                    <Button
                      size="icon"
                      variant="secondary"
                      className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white shadow-lg"
                      onClick={() => removeFromComparison(item.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                    
                    <div className="relative aspect-square overflow-hidden rounded-t-xl">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="p-6 space-y-4">
                      <div>
                        <Link to={`/product/${item.id}`}>
                          <h3 className="text-lg font-serif text-[#3A3A3A] hover:text-[#8B4513] transition-colors">
                            {item.name}
                          </h3>
                        </Link>
                        <div className="flex items-center mt-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <span
                                key={i}
                                className={`text-sm ${
                                  i < Math.floor(item.rating)
                                    ? 'text-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              >
                                ★
                              </span>
                            ))}
                          </div>
                          <span className="text-sm text-[#6B6B6B] ml-2">({item.reviews})</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-[#6B6B6B]">Price:</span>
                          <span className="font-semibold text-[#8B4513]">${item.price}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#6B6B6B]">Category:</span>
                          <span className="text-[#3A3A3A]">{item.category}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#6B6B6B]">Material:</span>
                          <span className="text-[#3A3A3A]">{item.material}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#6B6B6B]">Rating:</span>
                          <span className="text-[#3A3A3A]">{item.rating}/5</span>
                        </div>
                        {Object.entries(item.specifications).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="text-[#6B6B6B]">{key}:</span>
                            <span className="text-[#3A3A3A]">{value}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="pt-4 border-t border-[#F5F1EB]">
                        <Button
                          onClick={() => addToCart({
                            id: item.id,
                            name: item.name,
                            price: item.price,
                            image: item.image
                          })}
                          className="w-full bg-[#8B4513] hover:bg-[#7A3F12] text-white"
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}