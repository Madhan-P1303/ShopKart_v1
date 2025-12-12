import { ProductGrid } from '../ProductGrid';
import { mockProducts } from '@/lib/mockData';

export default function ProductGridExample() {
  return (
    <ProductGrid
      products={mockProducts.slice(0, 4)}
      onAddToCart={(p) => console.log('Add to cart:', p.name)}
      onProductClick={(p) => console.log('Clicked:', p.name)}
    />
  );
}
