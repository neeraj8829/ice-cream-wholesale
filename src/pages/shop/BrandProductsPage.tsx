import { useQuery } from '@tanstack/react-query';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, IceCream } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/lib/auth';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useCart } from '@/hooks/useCart';
import api from '@/lib/api';

const BrandProductsPage = () => {
  const { brandId } = useParams<{ brandId: string }>();
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();

  const { data: brand } = useQuery({
    queryKey: ['brand', brandId],
    queryFn: async () => {
      const response = await api.brands.getById(brandId!);
      return response.data;
    },
    enabled: !!brandId,
  });

  const { data: products, isLoading } = useQuery({
    queryKey: ['brand-products', brandId],
    queryFn: async () => {
      const response = await api.brands.getProducts(brandId!);
      return response.data;
    },
    enabled: !!brandId,
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/shop">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <IceCream className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Ice Cream Wholesale</span>
            </div>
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
            <ThemeToggle />
            <Button variant="ghost" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Brand Header */}
      <section className="py-12 px-4 bg-gradient-to-br from-primary/10 via-accent/5 to-background">
        <div className="container">
          <div className="flex items-center gap-6">
            {brand?.logoUrl && (
              <img
                src={brand.logoUrl}
                alt={brand.name}
                className="w-24 h-24 object-contain rounded-lg bg-white p-2"
              />
            )}
            <div>
              <h1 className="text-4xl font-bold mb-2">{brand?.name}</h1>
              {brand?.description && (
                <p className="text-lg text-muted-foreground">{brand.description}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 px-4">
        <div className="container">
          <h2 className="text-2xl font-bold mb-6">Products</h2>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-48 bg-muted rounded-lg" />
                  </CardHeader>
                  <CardContent>
                    <div className="h-4 bg-muted rounded mb-2" />
                    <div className="h-3 bg-muted rounded w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : products?.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No products available for this brand yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products?.map((product: any) => (
                <Link key={product.id} to={`/shop/products/${product.id}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader className="p-0">
                      {product.images && product.images.length > 0 ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                      ) : (
                        <div className="w-full h-48 bg-muted rounded-t-lg flex items-center justify-center">
                          <IceCream className="h-16 w-16 text-muted-foreground" />
                        </div>
                      )}
                    </CardHeader>
                    <CardContent className="p-4">
                      <CardTitle className="mb-2 text-lg">{product.name}</CardTitle>
                      {product.description && (
                        <CardDescription className="line-clamp-2 text-sm mb-3">
                          {product.description}
                        </CardDescription>
                      )}
                      {product.category && (
                        <Badge variant="secondary" className="text-xs">
                          {product.category.name}
                        </Badge>
                      )}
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

export default BrandProductsPage;
