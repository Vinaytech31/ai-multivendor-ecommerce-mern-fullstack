import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface Product {
  id: string;
  name: string;
  price: string;
  oldPrice?: string;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  badgeType?: 'new' | 'hot' | 'sale';
  shipsFree?: boolean;
}

export function ProductRow({ title, products, viewAllLink }: { title: string, products: Product[], viewAllLink?: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-8 border-t border-slate-100 first:border-0">
      <div className="flex justify-between items-end mb-6">
        <h2 className="text-2xl font-display font-bold text-slate-900">{title}</h2>
        {viewAllLink && (
          <Link to={viewAllLink} className="text-sm font-semibold text-primary-600 hover:text-primary-700 hover:underline">
            View All
          </Link>
        )}
      </div>

      <div className="relative">
        <div 
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory custom-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none' }}
        >
          {products.map((product) => (
            <Link 
              to={`/product/${product.id}`}
              key={product.id} 
              className="snap-start flex-shrink-0 w-[240px] group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary-100 transition-all duration-300 transform hover:-translate-y-1 block"
            >
              <div className="relative aspect-square bg-slate-50 p-4">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                />
                
                {product.badge && (
                  <div className={`absolute top-3 left-3 px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full ${
                    product.badgeType === 'new' ? 'bg-green-500 text-white' :
                    product.badgeType === 'hot' ? 'bg-orange-500 text-white' :
                    'bg-slate-900 text-white'
                  }`}>
                    {product.badge}
                  </div>
                )}
                
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button className="w-full bg-white/95 backdrop-blur-sm text-slate-900 font-semibold py-2.5 rounded-xl shadow-lg hover:bg-primary-600 hover:text-white transition-colors flex items-center justify-center gap-2">
                    <ShoppingCart size={16} /> Add
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                {product.shipsFree && (
                  <div className="text-[10px] uppercase tracking-wider font-bold text-green-600 mb-1">
                    Free Shipping
                  </div>
                )}
                <h3 className="font-medium text-slate-900 text-sm mb-1.5 line-clamp-2 group-hover:text-primary-600 transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={12} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className={i >= Math.floor(product.rating) ? "text-slate-300" : ""} />
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">({product.reviews})</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <div className="text-lg font-bold text-slate-900">₹{product.price}</div>
                  {product.oldPrice && (
                    <div className="text-sm text-slate-400 line-through">₹{product.oldPrice}</div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
