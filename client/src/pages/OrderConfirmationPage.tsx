import { useLocation, useRoute } from 'wouter';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Header } from '@/components/Header';

export function OrderConfirmationPage() {
  const [, params] = useRoute('/order-confirmation/:orderId');
  const [, setLocation] = useLocation();

  const orderId = params?.orderId || 'ORD-XXXXXX';

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-2xl mx-auto px-4 py-16">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
              <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
            </div>
            
            <h1 className="text-3xl font-bold mb-2" data-testid="text-success-title">
              Order Placed Successfully!
            </h1>
            <p className="text-muted-foreground mb-6">
              Thank you for your purchase. Your order has been confirmed.
            </p>

            <div className="bg-muted rounded-lg p-4 mb-6">
              <p className="text-sm text-muted-foreground mb-1">Order Number</p>
              <p className="text-xl font-semibold font-mono" data-testid="text-order-id">
                {orderId}
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-8">
              <Package className="h-4 w-4" />
              <span>Estimated delivery: 3-5 business days</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={() => setLocation('/orders')} data-testid="button-view-orders">
                View My Orders
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
              <Button variant="outline" onClick={() => setLocation('/')} data-testid="button-continue-shopping">
                Continue Shopping
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
