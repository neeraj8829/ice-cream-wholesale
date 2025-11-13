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
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to={product?.brandId ? `/shop/brands/${product.brandId}` : '/shop'}>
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

      {/* Product Detail */}
      <section className="py-12 px-4">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Product Images */}
            <div>
              {product?.images && product.images.length > 0 ? (
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              ) : (
                <div className="w-full aspect-square bg-muted rounded-lg flex items-center justify-center">
                  <IceCream className="h-32 w-32 text-muted-foreground" />
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                {product?.brand && (
                  <Badge variant="outline" className="mb-2">
                    {product.brand.name}
                  </Badge>
                )}
                <h1 className="text-4xl font-bold mb-4">{product?.name}</h1>
                {product?.description && (
                  <p className="text-lg text-muted-foreground">{product.description}</p>
                )}
              </div>

              {product?.category && (
                <div>
                  <Label className="text-sm text-muted-foreground">Category</Label>
                  <p className="text-lg">{product.category.name}</p>
                </div>
              )}

              <Card>
                <CardContent className="pt-6 space-y-4">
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
                      <div>
                        <Label className="text-sm text-muted-foreground">Price</Label>
                        <p className="text-3xl font-bold text-primary">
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
                        <div className="space-y-2">
                          <Label>Quantity</Label>
                          <div className="flex items-center gap-4">
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={decrementQuantity}
                              disabled={quantity <= 1}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={incrementQuantity}
                              disabled={quantity >= selectedVariant.stock}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      )}

                      {/* Subtotal */}
                      {selectedVariant.stock > 0 && (
                        <div className="pt-4 border-t">
                          <div className="flex justify-between items-center mb-4">
                            <Label className="text-lg">Subtotal</Label>
                            <p className="text-2xl font-bold">
                              ${(selectedVariant.price * quantity).toFixed(2)}
                            </p>
                          </div>
                          <Button
                            className="w-full"
                            size="lg"
                            onClick={handleAddToCart}
                          >
                            <ShoppingCart className="mr-2 h-5 w-5" />
                            Add to Cart
                          </Button>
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
