import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Smartphone, Laptop, Sofa, Shirt, Sparkles } from 'lucide-react';

const homeCategories = [
  { name: "Electronics", desc: "Gadgets & Gear", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80", slug: "electronics" },
  { name: "Fashion", desc: "Latest Trends", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80", slug: "fashion" },
  { name: "Home & Furniture", desc: "Living Space", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80", slug: "home-furniture" },
  { name: "Beauty", desc: "Personal Care", image: "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?w=400&q=80", slug: "beauty" },
];

export function CategoriesGrid() {
  return (
    <section className="py-8">
      <div className="flex justify-between items-end mb-6">
        <h2 className="text-2xl font-display font-bold text-slate-900">Shop by Category</h2>
        <Link to="/categories" className="text-sm font-semibold text-primary-600 hover:text-primary-700 hover:underline">
          All Categories
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {homeCategories.map((cat, i) => (
          <Link to={`/category/${cat.slug}`} key={cat.slug}>
            <motion.div 
              whileHover={{ y: -4 }}
              className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all"
            >
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
              <div className="absolute inset-0 p-5 flex flex-col justify-end">
                <h3 className="text-white font-display font-bold text-xl mb-1">{cat.name}</h3>
                <p className="text-slate-300 text-sm font-medium">{cat.desc}</p>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}
