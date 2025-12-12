import { ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { OrderStatusBadge } from './OrderStatusBadge';
import type { Order } from '@/lib/mockData';

interface OrderCardProps {
  order: Order;
  onClick?: (order: Order) => void;
}

export function OrderCard({ order, onClick }: OrderCardProps) {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Card className="hover-elevate cursor-pointer" onClick={() => onClick?.(order)} data-testid={`card-order-${order.id}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
        <div>
          <p className="font-semibold" data-testid={`text-order-id-${order.id}`}>{order.id}</p>
          <p className="text-sm text-muted-foreground">{formatDate(order.date)}</p>
        </div>
        <OrderStatusBadge status={order.status} />
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 mb-3 overflow-x-auto">
          {order.items.slice(0, 3).map((item) => (
            <div key={item.product.id} className="w-12 h-12 rounded-md overflow-hidden bg-muted shrink-0">
              <img
                src={item.product.image}
                alt={item.product.name}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {order.items.length > 3 && (
            <div className="w-12 h-12 rounded-md bg-muted flex items-center justify-center shrink-0">
              <span className="text-xs text-muted-foreground">+{order.items.length - 3}</span>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-sm text-muted-foreground">{order.items.length} item(s)</p>
            <p className="font-semibold" data-testid={`text-order-total-${order.id}`}>${order.total.toFixed(2)}</p>
          </div>
          <Button variant="ghost" size="sm" data-testid={`button-view-order-${order.id}`}>
            View Details
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
