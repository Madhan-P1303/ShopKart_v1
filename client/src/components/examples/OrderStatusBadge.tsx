import { OrderStatusBadge } from '../OrderStatusBadge';

export default function OrderStatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <OrderStatusBadge status="pending" />
      <OrderStatusBadge status="confirmed" />
      <OrderStatusBadge status="shipped" />
      <OrderStatusBadge status="delivered" />
    </div>
  );
}
