import { useNavigate } from 'react-router-dom';
import { CartDrawer } from '@/components/CartDrawer';

export const CartPage = () => {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
        <CartDrawer />
      </div>
    </main>
  );
};
