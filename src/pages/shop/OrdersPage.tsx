import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, IceCream, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/lib/auth';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useCart } from '@/hooks/useCart';
import api from '@/lib/api';
import { Order } from '@/types';
import { format } from 'date-fns';
import { AnimatedBackground } from '@/components/AnimatedBackground';

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500',
  confirmed: 'bg-blue-500',
  processing: 'bg-purple-500',
  shipped: 'bg-indigo-500',
  delivered: 'bg-green-500',
  cancelled: 'bg-red-500',
};

const OrdersPage = () => {
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();

  const { data: orders, isLoading } = useQuery({
    queryKey: ['orders', user?.id],
    queryFn: async () => {
      const response = await api.orders.getAll({ clientId: user?.id });
      return response.data;
    },
  });

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <AnimatedBackground />
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
        <div className="container flex h-16 sm:h-20 items-center justify-between px-4">
          <div className="flex items-center gap-2 sm:gap-4">
            <Link to="/shop">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Back</span>
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <IceCream className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              <span className="text-base sm:text-xl font-bold hidden md:inline">Ice Cream Wholesale</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <span className="text-xs sm:text-sm text-muted-foreground hidden lg:inline">
              Welcome, {user?.name}
            </span>
            <Link to="/shop/cart">
              <Button variant="outline" size="sm" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {getTotalItems() > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {getTotalItems()}
                  </Badge>
                )}
              </Button>
            </Link>
            <ThemeToggle />
            <Button variant="ghost" size="sm" onClick={logout} className="hidden sm:inline-flex">
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Orders List */}
      <section className="py-6 sm:py-8 md:py-12 px-4 relative z-10">
        <div className="container max-w-4xl">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">My Orders</h1>
            <p className="text-sm sm:text-base text-muted-foreground">View your order history and track deliveries</p>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-6 bg-muted rounded w-1/3 mb-2" />
                    <div className="h-4 bg-muted rounded w-1/4" />
                  </CardHeader>
                  <CardContent>
                    <div className="h-4 bg-muted rounded w-full mb-2" />
                    <div className="h-4 bg-muted rounded w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : orders?.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center px-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Package className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-2">No orders yet</h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-6">
                  Start shopping to place your first order
                </p>
                <Link to="/shop">
                  <Button size="lg">Browse Products</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {orders?.map((order: Order) => (
                <Card key={order.id} className="hover:shadow-lg transition-all border-2 overflow-hidden">
                  {/* Order Header */}
                  <div className="bg-gradient-to-r from-primary/5 to-accent/5 p-4 border-b">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-base sm:text-lg truncate">
                          Order #{order.orderId}
                        </h3>
                      </div>
                      <Badge className={`${statusColors[order.status]} text-xs px-2 py-1 whitespace-nowrap flex-shrink-0`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      📅 {format(new Date(order.createdAt), 'MMM dd, yyyy')}
                    </p>
                  </div>

                  <CardContent className="p-4">
                    {/* Order Items */}
                    <div className="space-y-2 mb-4">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                        Items ({order.items.length})
                      </p>
                      {order.items.map((item, index) => (
                        <div key={item.id} className={`flex items-start justify-between gap-3 py-2 ${index !== order.items.length - 1 ? 'border-b border-dashed' : ''}`}>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">
                              {item.variant?.product?.name || 'Product'}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs bg-muted px-2 py-0.5 rounded">
                                Qty: {item.qty}
                              </span>
                              <span className="text-xs text-muted-foreground hidden sm:inline">
                                SKU: {item.variant?.sku}
                              </span>
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-sm font-semibold">
                              ${(item.subtotal || 0).toFixed(2)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              ${(item.price || 0).toFixed(2)} each
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Total Section */}
                    <div className="bg-muted/50 rounded-lg p-3 mb-3">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-sm">Total Amount</span>
                        <span className="text-2xl font-bold text-primary">
                          ${(order.totalAmount || 0).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Footer Info */}
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
                      <span>🕐 Updated {format(new Date(order.updatedAt), 'MMM dd, h:mm a')}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default OrdersPage;
