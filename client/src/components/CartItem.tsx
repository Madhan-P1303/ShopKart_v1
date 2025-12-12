import { Plus, Minus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { CartItem as CartItemType } from '@/lib/mockData';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const { product, quantity } = item;

  return (
    <div className="flex gap-4 py-4 border-b last:border-b-0" data-testid={`cart-item-${product.id}`}>
      <div className="w-24 h-24 rounded-md overflow-hidden bg-muted shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-medium line-clamp-1" data-testid={`text-cart-item-name-${product.id}`}>
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground">{product.brand}</p>
        <p className="text-lg font-semibold mt-1" data-testid={`text-cart-item-price-${product.id}`}>
          ${product.price.toFixed(2)}
        </p>
      </div>
      <div className="flex flex-col items-end justify-between">
        <Button
          size="icon"
          variant="ghost"
          className="text-destructive"
          onClick={() => onRemove(product.id)}
          data-testid={`button-remove-${product.id}`}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="outline"
            onClick={() => onUpdateQuantity(product.id, quantity - 1)}
            disabled={quantity <= 1}
            data-testid={`button-decrease-${product.id}`}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-8 text-center font-medium" data-testid={`text-quantity-${product.id}`}>
            {quantity}
          </span>
          <Button
            size="icon"
            variant="outline"
            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
            data-testid={`button-increase-${product.id}`}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
