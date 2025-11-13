import { useQuery } from '@tanstack/react-query';
import { IceCream, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/lib/auth';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useCart } from '@/hooks/useCart';
import { toast } from '@/hooks/use-toast';
import api from '@/lib/api';
import { Link } from 'react-router-dom';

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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <IceCream className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Ice Cream Wholesale</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Welcome, {user?.name}
            </span>
            <Link to="/shop/cart">
              <Button variant="outline" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {getTotalItems() > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center">
                    {getTotalItems()}
                  </Badge>
                )}
              </Button>
            </Link>
            <Link to="/shop/orders">
              <Button variant="outline">My Orders</Button>
            </Link>
            <ThemeToggle />
            <Button variant="ghost" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/10 via-accent/5 to-background">
        <div className="container text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">
            Premium Ice Cream <span className="text-primary">Wholesale</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our selection of premium ice cream brands for your business
          </p>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="py-12 px-4">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8">Our Brands</h2>
          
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {brands?.map((brand: any) => (
                <Link key={brand.id} to={`/shop/brands/${brand.id}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      {brand.logoUrl ? (
                        <img
                          src={brand.logoUrl}
                          alt={brand.name}
                          className="w-full h-32 object-contain rounded-lg"
                        />
                      ) : (
                        <div className="w-full h-32 bg-muted rounded-lg flex items-center justify-center">
                          <IceCream className="h-12 w-12 text-muted-foreground" />
                        </div>
                      )}
                    </CardHeader>
                    <CardContent>
                      <CardTitle className="mb-2">{brand.name}</CardTitle>
                      {brand.description && (
                        <CardDescription className="line-clamp-2">
                          {brand.description}
                        </CardDescription>
                      )}
                      <Button className="w-full mt-4" variant="outline">
                        View Products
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
