import { Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function FlashDeals() {
  return (
    <div className="my-8 rounded-3xl overflow-hidden relative bg-gradient-to-r from-orange-500 to-red-500 shadow-lg shadow-orange-500/20">
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\\"20\\" height=\\"20\\" viewBox=\\"0 0 20 20\\" xmlns=\\"http://www.w3.org/2000/svg\\"%3E%3Cg fill=\\"%23ffffff\\" fill-opacity=\\"1\\" fill-rule=\\"evenodd\\"%3E%3Ccircle cx=\\"3\\" cy=\\"3\\" r=\\"3\\"/>%3Ccircle cx=\\"13\\" cy=\\"13\\" r=\\"3\\"/>%3C/g%3E%3C/svg%3E")', backgroundSize: '16px' }} />
      
      <div className="p-8 md:p-12 relative flex flex-col md:flex-row items-center justify-between gap-8 h-full">
        <div className="text-white">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur border border-white/30 text-xs font-semibold tracking-wide uppercase mb-4">
            <Sparkles size={14} /> Flash Deals
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Up to 60% Off</h2>
          <p className="text-orange-100 text-lg max-w-md">Grab these premium items before the timer runs out. Exclusive to our smart shoppers.</p>
        </div>

        <div className="flex flex-col items-center bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl">
          <div className="text-white/80 text-sm font-semibold uppercase tracking-wider mb-3">Ends in</div>
          <div className="flex gap-4 text-white">
            <div className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl font-display font-bold">08</span>
              <span className="text-xs uppercase font-medium mt-1">Hours</span>
            </div>
            <span className="text-4xl md:text-5xl font-display font-bold opacity-50">:</span>
            <div className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl font-display font-bold">45</span>
              <span className="text-xs uppercase font-medium mt-1">Mins</span>
            </div>
            <span className="text-4xl md:text-5xl font-display font-bold opacity-50">:</span>
            <div className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl font-display font-bold">30</span>
              <span className="text-xs uppercase font-medium mt-1">Secs</span>
            </div>
          </div>
          
          <Link to="/deals" className="mt-8 bg-white text-orange-600 hover:bg-slate-50 w-full py-3 rounded-full font-bold text-center flex items-center justify-center gap-2 transition-colors">
            Shop Deals <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
