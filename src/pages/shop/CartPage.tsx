import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/lib/auth';
import { AnimatedBackground } from '@/components/AnimatedBackground';

const CartPage = () => {
  const { items, updateQuantity, removeItem, getTotalPrice } = useCart();
  const { user } = useAuth();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-muted/30 to-background flex items-center justify-center px-4 relative">
        <AnimatedBackground />
        <Card className="max-w-md w-full border-2 shadow-xl animate-scaleIn">
          <CardContent className="pt-12 pb-8 px-6 text-center">
            <div className="relative mb-6">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto shadow-lg">
                <ShoppingBag className="h-12 w-12 sm:h-14 sm:w-14 text-primary" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-muted flex items-center justify-center shadow-md">
                <span className="text-2xl">🛒</span>
              </div>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">Your cart is empty</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">
              Looks like you haven't added any delicious ice cream yet. Start exploring our premium selection!
            </p>
            
            <div className="space-y-3">
              <Link to="/shop" className="block">
                <Button size="lg" className="w-full gap-2 h-12 text-base shadow-lg hover:shadow-xl transition-all">
                  <ShoppingBag className="h-5 w-5" />
                  Browse Products
                </Button>
              </Link>
              
              <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground pt-4">
                <div className="flex items-center gap-1">
                  <span>🚚</span>
                  <span>Free Shipping</span>
                </div>
                <div className="w-px h-4 bg-border" />
                <div className="flex items-center gap-1">
                  <span>🔒</span>
                  <span>Secure Checkout</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/30 to-background py-4 sm:py-6 md:py-8 relative">
      <AnimatedBackground />
      <div className="container max-w-7xl px-4 relative z-10">
        <div className="mb-6 sm:mb-8">
          <Link to="/shop">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="text-sm sm:text-base">Continue Shopping</span>
            </Button>
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">Shopping Cart</h1>
              <Badge variant="secondary" className="text-sm sm:text-base lg:text-lg px-3 sm:px-4 py-1 sm:py-2 w-fit">
                {items.length} {items.length === 1 ? 'item' : 'items'}
              </Badge>
            </div>
            
            {items.map((item) => (
              <Card key={item.variant.id} className="border-2 hover:shadow-lg transition-all hover:scale-[1.01]">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex gap-4">
                    {/* Product Image */}
                    {item.variant.product?.images?.[0] ? (
                      <img
                        src={item.variant.product.images[0]}
                        alt={item.variant.product.name}
                        className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg flex-shrink-0"
                      />
                    ) : (
                      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                        <ShoppingBag className="h-6 w-6 sm:h-8 sm:w-8 text-muted-foreground" />
                      </div>
                    )}

                    {/* Product Info & Actions */}
                    <div className="flex-1 min-w-0 flex flex-col">
                      {/* Product Details */}
                      <div className="flex justify-between gap-2 mb-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm sm:text-base truncate">{item.variant.product?.name}</h3>
                          <p className="text-xs sm:text-sm text-muted-foreground">SKU: {item.variant.sku}</p>
                          <p className="text-base sm:text-lg font-bold mt-1 text-primary">${item.variant.price.toFixed(2)}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.variant.id)}
                          className="h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>

                      {/* Quantity Controls & Subtotal */}
                      <div className="flex items-center justify-between gap-4 mt-auto">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.variant.id, item.quantity - 1)}
                            className="h-8 w-8 p-0"
                          >
                            -
                          </Button>
                          <Input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.variant.id, parseInt(e.target.value) || 1)}
                            className="w-12 sm:w-16 h-8 text-center text-sm"
                            min="1"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.variant.id, item.quantity + 1)}
                            className="h-8 w-8 p-0"
                          >
                            +
                          </Button>
                        </div>

                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">Subtotal</p>
                          <p className="text-sm sm:text-base font-bold">
                            ${(item.variant.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-6">
            <Card className="border-2 shadow-xl">
              <CardHeader className="bg-muted/50">
                <CardTitle className="text-xl sm:text-2xl">Order Summary</CardTitle>
                <CardDescription className="text-sm sm:text-base">Review your order</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6 pt-4 sm:pt-6">
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-muted-foreground">Tax (estimated)</span>
                    <span className="font-medium">${(getTotalPrice() * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between items-center">
                    <span className="font-bold text-base sm:text-lg">Total</span>
                    <span className="font-bold text-xl sm:text-2xl text-primary">
                      ${(getTotalPrice() * 1.1).toFixed(2)}
                    </span>
                  </div>
                </div>

                <Link to="/shop/checkout" className="block">
                  <Button className="w-full h-12 sm:h-14 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all" size="lg">
                    Proceed to Checkout
                    <span className="ml-2">→</span>
                  </Button>
                </Link>

                <div className="space-y-2 text-center">
                  <p className="text-xs text-muted-foreground">
                    Taxes and shipping calculated at checkout
                  </p>
                  <p className="text-xs text-muted-foreground">
                    🔒 Secure checkout • 💳 Multiple payment options
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
