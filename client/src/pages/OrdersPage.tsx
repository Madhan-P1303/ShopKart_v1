import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Header } from '@/components/Header';
import { OrderCard } from '@/components/OrderCard';
import { mockOrders, type Order } from '@/lib/mockData';

export function OrdersPage() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState('all');

  // todo: remove mock functionality - fetch from API
  const orders = mockOrders;

  const filteredOrders = activeTab === 'all'
    ? orders
    : orders.filter(order => {
        if (activeTab === 'active') return ['pending', 'confirmed', 'shipped'].includes(order.status);
        if (activeTab === 'delivered') return order.status === 'delivered';
        return true;
      });

  const handleOrderClick = (order: Order) => {
    setLocation(`/orders/${order.id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => setLocation('/')}
          className="mb-6"
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>

        <h1 className="text-3xl font-bold mb-8" data-testid="text-orders-title">My Orders</h1>

        {orders.length === 0 ? (
          <div className="text-center py-16">
            <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold mb-2">No Orders Yet</h2>
            <p className="text-muted-foreground mb-6">
              You haven't placed any orders yet. Start shopping now!
            </p>
            <Button onClick={() => setLocation('/')} data-testid="button-start-shopping">
              Start Shopping
            </Button>
          </div>
        ) : (
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6">
              <TabsTrigger value="all" data-testid="tab-all">All Orders</TabsTrigger>
              <TabsTrigger value="active" data-testid="tab-active">Active</TabsTrigger>
              <TabsTrigger value="delivered" data-testid="tab-delivered">Delivered</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-4">
              {filteredOrders.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No orders found in this category</p>
                </div>
              ) : (
                filteredOrders.map((order) => (
                  <OrderCard key={order.id} order={order} onClick={handleOrderClick} />
                ))
              )}
            </TabsContent>
          </Tabs>
        )}
      </main>
    </div>
  );
}
