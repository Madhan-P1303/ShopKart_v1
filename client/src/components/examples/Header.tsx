import { CartProvider } from '@/context/CartContext';
import { AuthProvider } from '@/context/AuthContext';
import { Header } from '../Header';

export default function HeaderExample() {
  return (
    <AuthProvider>
      <CartProvider>
        <Header onSearch={(q) => console.log('Search:', q)} />
      </CartProvider>
    </AuthProvider>
  );
}
