import { useQuery } from '@tanstack/react-query';
import { IceCream, ShoppingCart, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/lib/auth';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useCart } from '@/hooks/useCart';
import { toast } from '@/hooks/use-toast';
import api from '@/lib/api';
import { Link } from 'react-router-dom';
import { AnimatedBackground } from '@/components/AnimatedBackground';

const Shop = () => {
  const { user, logout } = useAuth();
  const { items, getTotalItems } = useCart();

  const { data: brands, isLoading } = useQuery({
    queryKey: ['brands'],
    queryFn: async () => {
      const response = await api.brands.getAll();
      return response.data;
    },
  });

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <AnimatedBackground />
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
        <div className="container flex h-16 sm:h-20 items-center justify-between px-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <IceCream className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            <span className="text-lg sm:text-xl font-bold hidden sm:inline">Ice Cream Wholesale</span>
            <span className="text-lg font-bold sm:hidden">ICW</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <span className="text-xs sm:text-sm text-muted-foreground hidden md:inline">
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
            <Link to="/shop/orders" className="hidden sm:inline-block">
              <Button variant="outline" size="sm">
                <span className="hidden lg:inline">My Orders</span>
                <span className="lg:hidden">Orders</span>
              </Button>
            </Link>
            <ThemeToggle />
            <Button variant="ghost" size="sm" onClick={logout} className="hidden sm:inline-flex">
              <span className="hidden lg:inline">Logout</span>
              <LogOut className="h-4 w-4 lg:hidden" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 md:py-20 px-4 z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent" />
        <div className="container text-center space-y-4 sm:space-y-6 relative z-10">
          <div className="inline-block animate-scaleIn">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-primary/20 flex items-center justify-center backdrop-blur-sm animate-pulse">
                <IceCream className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
              </div>
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight px-4 animate-fadeInUp">
            Premium Ice Cream
            <span className="block text-primary mt-2">Wholesale</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4 animate-fadeInUp stagger-1">
            Discover our curated selection of premium ice cream brands for your business
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-4 animate-fadeInUp stagger-2">
            <div className="text-center hover:scale-110 transition-transform duration-300">
              <p className="text-2xl sm:text-3xl font-bold text-primary">{brands?.length || 0}</p>
              <p className="text-xs sm:text-sm text-muted-foreground">Premium Brands</p>
            </div>
            <div className="w-px h-10 sm:h-12 bg-border" />
            <div className="text-center hover:scale-110 transition-transform duration-300">
              <p className="text-2xl sm:text-3xl font-bold text-primary">100+</p>
              <p className="text-xs sm:text-sm text-muted-foreground">Products</p>
            </div>
            <div className="w-px h-10 sm:h-12 bg-border" />
            <div className="text-center hover:scale-110 transition-transform duration-300">
              <p className="text-2xl sm:text-3xl font-bold text-primary">24/7</p>
              <p className="text-xs sm:text-sm text-muted-foreground">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="py-12 sm:py-16 px-4 bg-muted/30 relative z-10">
        <div className="container">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Our Premium Brands</h2>
            <p className="text-base sm:text-lg text-muted-foreground px-4">
              Trusted by businesses worldwide for quality and taste
            </p>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-32 bg-muted rounded-lg" />
                  </CardHeader>
                  <CardContent>
                    <div className="h-4 bg-muted rounded mb-2" />
                    <div className="h-3 bg-muted rounded w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : brands?.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No brands available yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {brands?.map((brand: any, index: number) => (
                <Link key={brand.id} to={`/shop/brands/${brand.id}`}>
                  <Card className={`group h-full hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer border-2 hover:border-primary/50 overflow-hidden animate-fadeInUp stagger-${Math.min(index + 1, 5)}`}>
                    <CardHeader className="p-0">
                      <div className="relative overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5">
                        {brand.logoUrl ? (
                          <img
                            src={brand.logoUrl}
                            alt={brand.name}
                            className="w-full h-48 object-contain p-6 group-hover:scale-110 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-48 flex items-center justify-center">
                            <IceCream className="h-16 w-16 text-primary/40 group-hover:text-primary transition-colors" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </CardHeader>
                    <CardContent className="p-6">
                      <CardTitle className="mb-3 text-2xl group-hover:text-primary transition-colors">
                        {brand.name}
                      </CardTitle>
                      {brand.description && (
                        <CardDescription className="line-clamp-2 text-base mb-4">
                          {brand.description}
                        </CardDescription>
                      )}
                      <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all" variant="outline" size="lg">
                        Explore Products
                        <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Shop;
