import { OrderCard } from '../OrderCard';
import { mockOrders } from '@/lib/mockData';

export default function OrderCardExample() {
  return (
    <div className="max-w-md">
      <OrderCard
        order={mockOrders[0]}
        onClick={(o) => console.log('View order:', o.id)}
      />
    </div>
  );
}
