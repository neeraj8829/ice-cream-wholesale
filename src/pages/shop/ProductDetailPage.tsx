import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, IceCream, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/lib/auth';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useCart } from '@/hooks/useCart';
import { toast } from '@/hooks/use-toast';
import api from '@/lib/api';
import { ProductVariant } from '@/types';

const ProductDetailPage = () => {
  const { productId } = useParams<{ productId: string }>();
  const { user, logout } = useAuth();
  const { addItem, getTotalItems } = useCart();
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  const { data: product } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const response = await api.products.getById(productId!);
      return response.data;
    },
    enabled: !!productId,
  });

  const { data: variants } = useQuery({
    queryKey: ['product-variants', productId],
    queryFn: async () => {
      const response = await api.variants.getByProductId(productId!);
      return response.data;
    },
    enabled: !!productId,
  });

  const selectedVariant = variants?.find((v: ProductVariant) => v.id === selectedVariantId);

  const handleAddToCart = () => {
    if (!selectedVariant) {
      toast({
        title: 'Please select a variant',
        description: 'Choose a size or variant before adding to cart',
        variant: 'destructive',
      });
      return;
    }

    if (quantity > selectedVariant.stock) {
      toast({
        title: 'Insufficient stock',
        description: `Only ${selectedVariant.stock} units available`,
        variant: 'destructive',
      });
      return;
    }

    addItem(selectedVariant, quantity);
    toast({
      title: 'Added to cart',
      description: `${quantity}x ${product?.name} added to your cart`,
    });
  };

  const incrementQuantity = () => {
    if (selectedVariant && quantity < selectedVariant.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
        <div className="container flex h-16 sm:h-20 items-center justify-between px-4">
          <div className="flex items-center gap-2 sm:gap-4">
            <Link to={product?.brandId ? `/shop/brands/${product.brandId}` : '/shop'}>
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

      {/* Product Detail */}
      <section className="py-6 sm:py-8 md:py-12 px-4 bg-gradient-to-b from-muted/30 to-background">
        <div className="container max-w-7xl">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-start">
            {/* Product Images */}
            <div className="md:sticky md:top-24">
              <div className="relative group">
                {product?.images && product.images.length > 0 ? (
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-br from-primary/5 to-accent/5 p-8">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-auto rounded-lg group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                  </div>
                ) : (
                  <div className="w-full aspect-square bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center shadow-xl">
                    <IceCream className="h-32 w-32 text-primary/40" />
                  </div>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6 sm:space-y-8">
              <div className="space-y-3 sm:space-y-4">
                {product?.brand && (
                  <Badge variant="outline" className="text-xs sm:text-sm px-2 sm:px-3 py-1">
                    {product.brand.name}
                  </Badge>
                )}
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                  {product?.name}
                </h1>
                {product?.description && (
                  <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                )}
              </div>

              {product?.category && (
                <div>
                  <Label className="text-sm text-muted-foreground">Category</Label>
                  <p className="text-lg">{product.category.name}</p>
                </div>
              )}

              <Card className="border-2 shadow-xl">
                <CardContent className="pt-8 space-y-6">
                  {/* Variant Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="variant">Select Variant</Label>
                    <Select value={selectedVariantId} onValueChange={setSelectedVariantId}>
                      <SelectTrigger id="variant">
                        <SelectValue placeholder="Choose size/variant" />
                      </SelectTrigger>
                      <SelectContent>
                        {variants?.map((variant: ProductVariant) => (
                          <SelectItem key={variant.id} value={variant.id}>
                            {variant.sku} - ${variant.price.toFixed(2)} 
                            {variant.attributes?.size && ` (${variant.attributes.size})`}
                            {variant.stock === 0 && ' - Out of Stock'}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedVariant && (
                    <>
                      {/* Price */}
                      <div className="bg-primary/5 p-4 rounded-lg">
                        <Label className="text-sm text-muted-foreground">Price per unit</Label>
                        <p className="text-4xl font-bold text-primary mt-1">
                          ${selectedVariant.price.toFixed(2)}
                        </p>
                      </div>

                      {/* Stock */}
                      <div>
                        <Label className="text-sm text-muted-foreground">Stock Available</Label>
                        <p className="text-lg">
                          {selectedVariant.stock > 0 ? (
                            <span className="text-green-600">{selectedVariant.stock} units</span>
                          ) : (
                            <span className="text-destructive">Out of Stock</span>
                          )}
                        </p>
                      </div>

                      {/* Quantity */}
                      {selectedVariant.stock > 0 && (
                        <div className="space-y-3">
                          <Label className="text-base">Quantity</Label>
                          <div className="flex items-center gap-4 bg-muted p-2 rounded-lg w-fit">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={decrementQuantity}
                              disabled={quantity <= 1}
                              className="h-12 w-12"
                            >
                              <Minus className="h-5 w-5" />
                            </Button>
                            <span className="text-3xl font-bold w-16 text-center">{quantity}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={incrementQuantity}
                              disabled={quantity >= selectedVariant.stock}
                              className="h-12 w-12"
                            >
                              <Plus className="h-5 w-5" />
                            </Button>
                          </div>
                        </div>
                      )}

                      {/* Subtotal */}
                      {selectedVariant.stock > 0 && (
                        <div className="pt-6 border-t space-y-4">
                          <div className="flex justify-between items-center bg-muted/50 p-4 rounded-lg">
                            <Label className="text-lg font-semibold">Subtotal</Label>
                            <p className="text-3xl font-bold text-primary">
                              ${(selectedVariant.price * quantity).toFixed(2)}
                            </p>
                          </div>
                          <Button
                            className="w-full h-14 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                            size="lg"
                            onClick={handleAddToCart}
                          >
                            <ShoppingCart className="mr-2 h-6 w-6" />
                            Add to Cart
                          </Button>
                          <p className="text-sm text-center text-muted-foreground">
                            Free shipping on orders over $100
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Variant Attributes */}
              {selectedVariant?.attributes && Object.keys(selectedVariant.attributes).length > 0 && (
                <Card>
                  <CardContent className="pt-6">
                    <Label className="text-lg mb-3 block">Product Details</Label>
                    <div className="space-y-2">
                      {Object.entries(selectedVariant.attributes).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="text-muted-foreground capitalize">{key}:</span>
                          <span className="font-medium">{String(value)}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetailPage;
