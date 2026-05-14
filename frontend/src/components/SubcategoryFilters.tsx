import { useState } from 'react';
import { ChevronDown, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function SubcategoryFilters() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-display font-semibold text-lg text-slate-900">Filters</h3>
        <button className="text-xs font-medium text-primary-600 hover:text-primary-700">Clear all</button>
      </div>

      <div className="space-y-6">
        <FilterSection title="Price Range" defaultOpen>
          <div className="pt-2">
            <div className="flex gap-4 mb-4">
              <input type="number" placeholder="Min ₹" className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:ring-1 focus:ring-primary-500 outline-none" />
              <input type="number" placeholder="Max ₹" className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:ring-1 focus:ring-primary-500 outline-none" />
            </div>
            <button className="w-full bg-slate-900 text-white rounded-lg py-2 text-sm font-medium hover:bg-slate-800 transition-colors">
              Apply
            </button>
          </div>
        </FilterSection>

        <FilterSection title="Brand" defaultOpen>
          <div className="space-y-3 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
            {['Apple', 'Samsung', 'Sony', 'Xiaomi', 'OnePlus', 'Bose'].map(brand => (
              <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center w-5 h-5">
                  <input type="checkbox" className="peer appearance-none w-5 h-5 border border-slate-300 rounded focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 checked:bg-primary-600 checked:border-primary-600 transition-all cursor-pointer" />
                  <svg className="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100" viewBox="0 0 14 10" fill="none">
                    <path d="M1 5L4.5 8.5L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-sm text-slate-600 group-hover:text-slate-900">{brand}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        <FilterSection title="Customer Ratings" defaultOpen>
          <div className="space-y-3">
            {[4, 3, 2, 1].map(rating => (
              <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center w-5 h-5">
                  <input type="radio" name="rating" className="peer appearance-none w-5 h-5 border border-slate-300 rounded-full focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 checked:border-primary-600 checked:border-[6px] transition-all cursor-pointer" />
                </div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      className={i < rating ? "text-amber-400 fill-amber-400" : "text-slate-200"} 
                    />
                  ))}
                  <span className="text-sm text-slate-500 ml-1">& Up</span>
                </div>
              </label>
            ))}
          </div>
        </FilterSection>

        <FilterSection title="Offers & Discounts" defaultOpen>
          <div className="space-y-3">
            {['Buy More Save More', 'Special Price', 'Bank Offer', 'Coupon Available'].map(offer => (
              <label key={offer} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center w-5 h-5">
                  <input type="checkbox" className="peer appearance-none w-5 h-5 border border-slate-300 rounded focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 checked:bg-primary-600 checked:border-primary-600 transition-all cursor-pointer" />
                  <svg className="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100" viewBox="0 0 14 10" fill="none">
                    <path d="M1 5L4.5 8.5L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-sm text-slate-600 group-hover:text-slate-900">{offer}</span>
              </label>
            ))}
          </div>
        </FilterSection>
      </div>
    </div>
  );
}

function FilterSection({ title, children, defaultOpen = false }: { title: string, children: React.ReactNode, defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-slate-100 pb-5 last:border-0 last:pb-0">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="flex items-center justify-between w-full text-left"
      >
        <span className="font-semibold text-slate-800 text-sm">{title}</span>
        <ChevronDown size={16} className={`text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-4">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
