import React from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, ShoppingBag, Truck, Gift } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from '../contexts/AppContext';
import { toast } from 'sonner@2.0.3';

export function CartSidebar() {
  const { 
    cartItems, 
    cartTotal, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    removeFromCart 
  } = useApp();

  const freeShippingThreshold = 500;
  const shippingProgress = Math.min((cartTotal / freeShippingThreshold) * 100, 100);
  const remainingForFreeShipping = Math.max(freeShippingThreshold - cartTotal, 0);

  const handleRemoveItem = (id: string, name: string) => {
    removeFromCart(id);
    toast.success(`${name} removed from cart`);
  };
  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-lg bg-[#FEFEFE] border-l border-[#F5F1EB]">
        <SheetHeader className="border-b border-[#F5F1EB] pb-4">
          <SheetTitle className="flex items-center text-[#3A3A3A] font-serif text-xl">
            <ShoppingBag className="h-5 w-5 mr-2" />
            Shopping Cart ({cartItems.length})
          </SheetTitle>
        </SheetHeader>

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <ShoppingBag className="h-16 w-16 text-[#F5F1EB] mb-4" />
            <h3 className="text-lg font-serif text-[#3A3A3A] mb-2">Your cart is empty</h3>
            <p className="text-[#6B6B6B] mb-4">Add some beautiful furniture to get started</p>
            <Button onClick={() => setIsCartOpen(false)} className="bg-[#8B4513] hover:bg-[#7A3F12] text-white">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            {/* Free Shipping Progress */}
            <div className="px-4 py-3 bg-gradient-to-r from-[#F5F1EB] to-[#F5F1EB]/70 rounded-lg mb-4">
              {cartTotal >= freeShippingThreshold ? (
                <div className="flex items-center gap-2 text-green-600">
                  <Gift className="w-4 h-4" />
                  <span className="text-sm font-medium">You qualify for free shipping!</span>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#6B6B6B]">Free shipping</span>
                    <span className="text-sm font-medium text-[#8B4513]">
                      ${remainingForFreeShipping.toFixed(2)} away
                    </span>
                  </div>
                  <Progress value={shippingProgress} className="h-2" />
                </div>
              )}
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto py-2 space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="group flex items-center space-x-3 p-3 bg-[#F5F1EB]/30 rounded-lg hover:bg-[#F5F1EB]/50 transition-colors">
                  <div className="flex-shrink-0">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-[#3A3A3A] truncate">
                      {item.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-base font-semibold text-[#8B4513]">
                        ${item.price}
                      </p>
                      {item.quantity > 1 && (
                        <Badge variant="secondary" className="text-xs">
                          × {item.quantity}
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-[#6B6B6B] mt-1">
                      Total: ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-2">
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7 border-[#F5F1EB] hover:bg-[#F5F1EB] opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-6 text-center text-xs text-[#3A3A3A] font-medium">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7 border-[#F5F1EB] hover:bg-[#F5F1EB] opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-[#6B6B6B] hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => handleRemoveItem(item.id, item.name)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="border-t border-[#F5F1EB] pt-4 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-base text-[#6B6B6B]">Subtotal</span>
                  <span className="text-base font-medium text-[#3A3A3A]">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-base text-[#6B6B6B]">Shipping</span>
                  <span className="text-base font-medium text-[#3A3A3A]">
                    {cartTotal >= freeShippingThreshold ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      '$29.99'
                    )}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-[#F5F1EB]/50">
                  <span className="text-lg font-serif text-[#3A3A3A]">Total</span>
                  <span className="text-xl font-semibold text-[#8B4513]">
                    ${(cartTotal + (cartTotal >= freeShippingThreshold ? 0 : 29.99)).toFixed(2)}
                  </span>
                </div>
              </div>
              
              <div className="space-y-2">
                <Link to="/checkout" onClick={() => setIsCartOpen(false)}>
                  <Button 
                    size="lg" 
                    className="w-full bg-[#8B4513] hover:bg-[#7A3F12] text-white h-12 font-medium"
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Secure Checkout
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white"
                  onClick={() => setIsCartOpen(false)}
                >
                  Continue Shopping
                </Button>
              </div>
              
              <div className="flex items-center justify-center gap-2 text-xs text-[#6B6B6B]">
                <Truck className="w-3 h-3" />
                <span>Free delivery on orders over $500</span>
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}