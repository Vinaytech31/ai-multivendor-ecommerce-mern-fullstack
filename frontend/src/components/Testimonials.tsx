'use client';

import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Verified Buyer",
    content: "The AI recommendation engine is scary good. It suggested a jacket I didn't know I needed, and it's basically the only thing I wear now. Shipping was incredibly fast too.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Tech Enthusiast",
    content: "Minimalist, clean, and incredibly fast. Rebel's Kart feels like shopping in the future. The product comparisons using the AI chatbot saved me hours of research.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80"
  },
  {
    id: 3,
    name: "Emma Watson",
    role: "Fashion Blogger",
    content: "I'm obsessed with the UI. The clean aesthetics make the products pop, and the 1-click checkout is dangerously easy. This is the new standard for e-commerce.",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80"
  }
];

export function Testimonials() {
  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Loved by Shoppers</h2>
        <p className="text-slate-500 max-w-2xl mx-auto">Don't just take our word for it. See what our community has to say about the Rebel's Kart experience.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div key={t.id} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:border-primary-100 transition-all duration-300">
            <div className="flex text-amber-400 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill={i < t.rating ? "currentColor" : "none"} className={i >= t.rating ? "text-slate-300" : ""} />
              ))}
            </div>
            <p className="text-slate-700 mb-6 italic leading-relaxed">"{t.content}"</p>
            <div className="flex items-center gap-4">
              <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                <p className="text-xs text-slate-500 font-medium">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
