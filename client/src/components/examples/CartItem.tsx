import { CartItem } from '../CartItem';
import { mockProducts } from '@/lib/mockData';

export default function CartItemExample() {
  return (
    <div className="max-w-lg">
      <CartItem
        item={{ product: mockProducts[0], quantity: 2 }}
        onUpdateQuantity={(id, qty) => console.log('Update:', id, qty)}
        onRemove={(id) => console.log('Remove:', id)}
      />
    </div>
  );
}
