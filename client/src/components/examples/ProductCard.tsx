import { ProductCard } from '../ProductCard';
import { mockProducts } from '@/lib/mockData';

export default function ProductCardExample() {
  return (
    <div className="w-64">
      <ProductCard
        product={mockProducts[0]}
        onAddToCart={(p) => console.log('Add to cart:', p.name)}
        onClick={(p) => console.log('Clicked:', p.name)}
      />
    </div>
  );
}
