import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    title: "The Future of",
    highlight: "Footwear",
    desc: "AI-adaptive material that changes shape based on your steps. Experience the next generation of comfort.",
    price: "₹299.00",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80",
    color: "from-red-500/20 to-orange-500/20"
  },
  {
    title: "Immersive",
    highlight: "Audio XR",
    desc: "Spatial audio reinvented with neural-net noise cancellation. Pure silence. Pure sound.",
    price: "₹349.00",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
    color: "from-blue-500/20 to-indigo-500/20"
  },
  {
    title: "Quantum",
    highlight: "Chronos",
    desc: "The smart watch that anticipates your needs. Health tracking powered by deep learning.",
    price: "₹499.00",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
    color: "from-purple-500/20 to-pink-500/20"
  }
];

export function HomeHero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(c => (c + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative rounded-3xl overflow-hidden bg-slate-900 h-[500px] flex items-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className={`absolute inset-0 bg-gradient-to-br ${slides[current].color} opacity-40`}
        />
      </AnimatePresence>

      <div className="absolute inset-0 flex">
        {/* Left Content */}
        <div className="w-full lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center z-10 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={`content-${current}`}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white text-xs font-semibold tracking-wide uppercase mb-6">
              <Sparkles size={14} className="text-primary-400" />
              AI Recommended
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-display font-medium text-white mb-2 tracking-tight">
              {slides[current].title}
            </h1>
            <h1 className="text-5xl lg:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-indigo-400 mb-6 drop-shadow-sm">
              {slides[current].highlight}
            </h1>
            
            <p className="text-slate-300 text-lg max-w-md mb-8 leading-relaxed font-sans">
              {slides[current].desc}
            </p>

            <div className="flex items-center gap-6">
              <button className="bg-white text-slate-900 px-8 py-3.5 rounded-full font-semibold hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                Shop Now <ArrowRight size={18} />
              </button>
              <div className="text-white">
                <span className="text-sm text-slate-400 block font-medium">Starting at</span>
                <span className="text-2xl font-display font-bold">{slides[current].price}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Image */}
        <div className="hidden lg:flex w-1/2 items-center justify-center relative p-12">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={`img-${current}`}
              initial={{ opacity: 0, scale: 0.8, rotate: -5, x: 50 }}
              animate={{ opacity: 1, scale: 1, rotate: 0, x: 0 }}
              exit={{ opacity: 0, scale: 1.1, rotate: 5, x: -50 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="relative w-[400px] h-[400px] rounded-full overflow-hidden border-4 border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <img 
                src={slides[current].image} 
                alt="Product" 
                className="w-full h-full object-cover scale-110"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-6 left-10 lg:left-16 flex gap-3 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              current === idx ? 'bg-white w-8' : 'bg-white/30 w-4 hover:bg-white/50'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
