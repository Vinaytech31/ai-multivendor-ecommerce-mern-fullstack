import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, ShoppingCart, User, Menu, X, Mic, Sparkles, ChevronRight,
  Shirt, Smartphone, Sofa, ShoppingBasket, BookOpen, Dumbbell, Car
} from 'lucide-react';
import { CartDrawer } from './CartDrawer';

// Map icon strings to components
const IconMap: Record<string, any> = {
  Shirt, Smartphone, Sofa, Sparkles, ShoppingBasket, BookOpen, Dumbbell, Car
};

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Fetch categories from Backend API to simulate MERN stack connectivity
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => {
        if(data.success) setCategories(data.data);
      })
      .catch(err => console.error("Error fetching categories", err));
  }, []);

  return (
    <>
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'glass py-3' : 'bg-white/90 backdrop-blur-sm shadow-sm py-4 border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-6">
            
            {/* Logo */}
            <div className="flex items-center gap-4">
              <button 
                className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-primary-600"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu size={24} />
              </button>
              
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center text-white font-bold shadow-lg shadow-slate-900/30 group-hover:scale-105 transition-transform">
                  <ShoppingCart size={20} className="ml-[-2px]" />
                </div>
                <span className="text-2xl font-[var(--font-playfair)] italic font-bold tracking-tight text-slate-900 flex items-baseline gap-1">
                  Rebel's <span className="text-primary-600 font-sans not-italic text-xl">Kart</span>
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-2" onMouseLeave={() => setActiveCategory(null)}>
              <Link 
                to="/" 
                className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors"
              >
                Home
              </Link>
              
              <div 
                className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-primary-600 cursor-pointer transition-colors flex items-center gap-1"
                onMouseEnter={() => setActiveCategory('more')}
              >
                Categories
                <ChevronRight size={14} className="rotate-90" />
              </div>

              <Link 
                to="/orders" 
                className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors"
              >
                Orders
              </Link>

              {/* Mega Menu Dropdown */}
              <AnimatePresence>
                {activeCategory === 'more' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-2xl overflow-hidden mt-0"
                  >
                    <div className="max-w-7xl mx-auto p-8">
                      <div className="grid grid-cols-4 gap-8">
                        {categories.map((cat: any) => (
                          <MegaMenuColumn key={cat.id} category={cat} />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </nav>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
              </div>
              <input 
                type="text" 
                placeholder="Ask Rebel's Kart AI to find anything..." 
                className="w-full pl-10 pr-12 py-2.5 rounded-full border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all"
              />
              <button className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <div className="p-1.5 rounded-full hover:bg-primary-50 transition-colors group">
                  <Mic className="h-4 w-4 text-slate-400 group-hover:text-primary-600" />
                </div>
              </button>
              
              {/* AI Badge */}
              <div className="absolute -top-2.5 -right-2 bg-gradient-to-r from-indigo-500 to-primary-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1 z-10">
                <Sparkles size={10} /> AI
              </div>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button className="md:hidden p-2 text-slate-600 hover:text-primary-600 rounded-full hover:bg-slate-50">
                <Search size={22} />
              </button>
              <Link to="/dashboard" className="p-2 text-slate-600 hover:text-primary-600 rounded-full hover:bg-slate-50 flex flex-col items-center gap-1">
                <User size={22} />
                <span className="text-[10px] font-medium hidden sm:block">Account</span>
              </Link>
              <button className="p-2 text-slate-600 hover:text-primary-600 rounded-full hover:bg-slate-50 relative flex flex-col items-center gap-1" onClick={() => setCartOpen(true)}>
                <ShoppingCart size={22} />
                <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-primary-600 text-[10px] font-bold text-white flex items-center justify-center border-2 border-white">
                  3
                </span>
                <span className="text-[10px] font-medium hidden sm:block">₹145</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-white shadow-2xl z-50 flex flex-col lg:hidden"
            >
              <div className="p-4 border-b flex justify-between items-center bg-slate-50">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white">
                    <ShoppingCart size={16} />
                  </div>
                  <span className="font-display font-bold text-lg">Menu</span>
                </div>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-slate-500 hover:bg-slate-200 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto mega-scroll p-4">
                <div className="space-y-1">
                  {categories.map((category: any) => (
                    <MobileAccordion key={category.id} category={category} close={() => setMobileMenuOpen(false)} />
                  ))}
                </div>
              </div>
              
              <div className="p-4 border-t bg-slate-50">
                <div className="flex gap-4">
                  <button className="flex-1 py-3 px-4 bg-slate-100 text-slate-800 rounded-xl font-medium text-sm text-center">
                    Login
                  </button>
                  <button className="flex-1 py-3 px-4 bg-primary-600 text-white rounded-xl font-medium text-sm text-center shadow-lg shadow-primary-500/25">
                    Sign Up
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function MegaMenuColumn({ category }: { category: any }) {
  return (
    <div>
      <h4 className="text-sm font-display font-bold text-slate-900 mb-3 flex items-center gap-2">
        {category.name}
      </h4>
      <div className="space-y-2">
        {category.subcategories.slice(0, 6).map((sub: any) => (
          <Link
            key={sub.name}
            to={`/category/${category.slug}/sub/${sub.slug}`}
            className="block text-sm text-slate-500 hover:text-primary-600 transition-colors"
          >
            {sub.name}
          </Link>
        ))}
        {category.subcategories.length > 6 && (
          <Link to={`/category/${category.slug}`} className="block text-sm text-primary-600 font-medium hover:underline mt-2">
            View all {category.name} &rarr;
          </Link>
        )}
      </div>
    </div>
  );
}

function MobileAccordion({ category, close }: { category: any, close: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const Icon = IconMap[category.icon] || Sparkles;

  return (
    <div className="border border-slate-100 rounded-2xl mb-2 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 flex items-center justify-between text-left bg-white hover:bg-slate-50"
      >
        <span className="flex items-center gap-3 font-medium text-slate-800">
          <div className="w-8 h-8 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center">
            <Icon size={16} />
          </div>
          {category.name}
        </span>
        <ChevronRight 
          size={18} 
          className={`text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`} 
        />
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden bg-slate-50"
          >
            <div className="p-4 pt-0 grid grid-cols-1 gap-1">
              <Link
                to={`/category/${category.slug}`}
                onClick={close}
                className="py-2 px-3 text-sm font-semibold text-primary-600 rounded-lg hover:bg-primary-50"
              >
                View full category
              </Link>
              {category.subcategories.map((sub: any) => (
                <Link
                  key={sub.name}
                  to={`/category/${category.slug}/sub/${sub.slug}`}
                  onClick={close}
                  className="py-2 px-3 text-sm text-slate-600 rounded-lg hover:bg-slate-100 flex justify-between items-center"
                >
                  {sub.name}
                  {sub.badge && (
                    <span className="text-[10px] text-primary-600 font-medium bg-primary-100 px-2 py-0.5 rounded-full">
                      {sub.badge}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
