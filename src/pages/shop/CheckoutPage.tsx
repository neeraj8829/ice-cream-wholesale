import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { v4 as uuidv4 } from 'uuid';
import { ArrowLeft, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/lib/auth';
import { toast } from '@/hooks/use-toast';
import api from '@/lib/api';

const CheckoutPage = () => {
  const { items, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orderSuccess, setOrderSuccess] = useState(false);

  const orderMutation = useMutation({
    mutationFn: async () => {
      const idempotencyKey = uuidv4();
      const orderData = {
        clientId: user!.id,
        items: items.map(item => ({
          variantId: item.variant.id,
          qty: item.quantity,
        })),
        metadata: {
          totalAmount: getTotalPrice(),
        },
      };

      const response = await api.orders.create(orderData, idempotencyKey);
      return response.data;
    },
    onSuccess: (data) => {
      setOrderSuccess(true);
      clearCart();
      toast({
        title: 'Order placed successfully!',
        description: `Order #${data.orderId} has been created.`,
      });
      
      setTimeout(() => {
        navigate('/shop/orders');
      }, 3000);
    },
    onError: (error: any) => {
      const errorMessage = error.response?.data?.message || 'Failed to place order';
      toast({
        title: 'Order failed',
        description: errorMessage,
        variant: 'destructive',
      });
    },
  });

  if (items.length === 0 && !orderSuccess) {
    navigate('/shop/cart');
    return null;
  }

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-10 w-10 text-success" />
            </div>
            <CardTitle className="text-2xl">Order Placed Successfully!</CardTitle>
            <CardDescription>
              Thank you for your order. You will be redirected to your orders page.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-4xl">
        <div className="mb-6">
          <Link to="/shop/cart">
            <Button variant="ghost">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Cart
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Order Summary */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
            <Card>
              <CardContent className="p-6 space-y-4">
                {items.map((item) => (
                  <div key={item.variant.id} className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{item.variant.product?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.quantity} × ${item.variant.price.toFixed(2)}
                      </p>
                    </div>
                    <p className="font-medium">
                      ${(item.variant.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax (10%)</span>
                    <span>${(getTotalPrice() * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${(getTotalPrice() * 1.1).toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Shipping Info */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Delivery Information</h2>
            <Card>
              <CardHeader>
                <CardTitle>Delivering to</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium">{user?.name}</p>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                </div>

                <div className="border-t pt-4">
                  <p className="text-sm text-muted-foreground mb-4">
                    Your order will be processed and you'll receive a confirmation email shortly.
                  </p>

                  <Button
                    onClick={() => orderMutation.mutate()}
                    disabled={orderMutation.isPending}
                    className="w-full"
                    size="lg"
                  >
                    {orderMutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing Order...
                      </>
                    ) : (
                      'Place Order'
                    )}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground mt-4">
                    By placing this order, you agree to our terms and conditions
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

export default CheckoutPage;
