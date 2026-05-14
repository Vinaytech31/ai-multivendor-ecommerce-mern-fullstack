import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function CartDrawer({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  // Mock cart items
  const [items, setItems] = useState([
    {
      id: "1",
      name: "Apple AirPods Pro 2nd Gen",
      price: 249.00,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1606220838315-056192d5e927?w=200&q=80",
    },
    {
      id: "6",
      name: "Nike Air Max 2026 Innovation",
      price: 180.00,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80",
    }
  ]);

  const updateQuantity = (id: string, delta: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newQ = item.quantity + delta;
        return { ...item, quantity: newQ > 0 ? newQ : 1 };
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full md:w-[450px] bg-white shadow-2xl z-50 flex flex-col"
          >
            <div className="p-4 sm:p-6 border-b flex justify-between items-center bg-white">
              <h2 className="text-xl font-display font-bold text-slate-900 flex items-center gap-2">
                <ShoppingCart size={24} className="text-primary-600" />
                Your Cart
                <span className="bg-slate-100 text-slate-600 text-sm py-0.5 px-2 rounded-full font-medium ml-2">{items.length}</span>
              </h2>
              <button 
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4">
                  <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                    <ShoppingCart size={48} className="text-slate-300" />
                  </div>
                  <p className="text-lg font-medium">Your cart is empty</p>
                  <button onClick={onClose} className="text-primary-600 font-semibold hover:underline">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                items.map(item => (
                  <div key={item.id} className="flex gap-4 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm relative group">
                    <div className="w-24 h-24 bg-slate-50 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-semibold text-slate-900 text-sm line-clamp-2 pr-6">{item.name}</h3>
                        <p className="font-bold text-slate-900 mt-1">₹{item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-slate-200 rounded-lg">
                          <button onClick={() => updateQuantity(item.id, -1)} className="px-2.5 py-1 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-l-lg transition-colors">-</button>
                          <span className="px-3 text-sm font-semibold sm:min-w-[2rem] text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="px-2.5 py-1 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-r-lg transition-colors">+</button>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="absolute top-3 right-3 p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t bg-slate-50 p-4 sm:p-6 pb-safe">
                <div className="space-y-3 hidden sm:block mb-4 text-sm text-slate-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-slate-900">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-green-600 font-semibold">Free</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-200 sm:border-0 sm:mb-4 sm:pb-0">
                  <span className="text-base sm:text-lg font-semibold text-slate-900">Total</span>
                  <span className="text-xl sm:text-2xl font-bold text-slate-900">₹{subtotal.toFixed(2)}</span>
                </div>

                <Link 
                  to="/checkout"
                  onClick={onClose} 
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white rounded-xl py-3.5 sm:py-4 font-bold text-base sm:text-lg shadow-lg shadow-primary-600/25 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Checkout <ArrowRight size={20} />
                </Link>
                
                <div className="mt-4 text-center">
                  <button onClick={onClose} className="text-sm text-slate-500 hover:text-slate-800 transition-colors">
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
