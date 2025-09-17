import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useApp } from '../contexts/AppContext';

export function WishlistPage() {
  const { wishlistItems, removeFromWishlist, addToCart } = useApp();
  
  return (
    <div className="py-8 bg-[#FEFEFE] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif text-[#3A3A3A] mb-4">
            My Wishlist
          </h1>
          <p className="text-lg text-[#6B6B6B]">
            {wishlistItems.length} items saved for later
          </p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="h-24 w-24 text-[#F5F1EB] mx-auto mb-6" />
            <h2 className="text-2xl font-serif text-[#3A3A3A] mb-4">
              Your wishlist is empty
            </h2>
            <p className="text-[#6B6B6B] mb-6">
              Start adding items you love to keep track of them
            </p>
            <Link to="/shop">
              <Button className="bg-[#8B4513] hover:bg-[#7A3F12] text-white">
                Continue Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="relative aspect-square overflow-hidden rounded-t-xl">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-4 right-4 bg-white/90 hover:bg-white shadow-lg text-red-500"
                    onClick={() => removeFromWishlist(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="p-4">
                  <Link to={`/product/${item.id}`}>
                    <h3 className="font-serif text-[#3A3A3A] mb-2 hover:text-[#8B4513] transition-colors">
                      {item.name}
                    </h3>
                  </Link>
                  
                  <div className="flex items-center mb-3">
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
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-semibold text-[#8B4513]">
                        ${item.price}
                      </span>
                      {item.originalPrice && (
                        <span className="text-sm text-[#6B6B6B] line-through">
                          ${item.originalPrice}
                        </span>
                      )}
                    </div>
                    
                    <Button
                      size="sm"
                      onClick={() => addToCart({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        image: item.image
                      })}
                      className="bg-[#8B4513] hover:bg-[#7A3F12] text-white"
                    >
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}