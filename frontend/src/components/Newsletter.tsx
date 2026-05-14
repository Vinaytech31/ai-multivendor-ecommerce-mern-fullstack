export function Newsletter() {
  return (
    <section className="my-16 rounded-3xl overflow-hidden bg-slate-900 relative">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-400 via-slate-900 to-slate-900"></div>
      
      <div className="px-6 py-16 md:py-20 md:px-12 relative z-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur border border-white/10 text-xs font-semibold tracking-wide uppercase text-white mb-6">
          VIP Access
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Join the Rebellion</h2>
        <p className="text-slate-400 text-lg mb-8">
          Subscribe to our newsletter to receive early access to upcoming drops, exclusive discounts, and personalized AI style recommendations.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all font-medium"
            required
          />
          <button 
            type="submit" 
            className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 px-6 rounded-xl transition-colors shadow-lg shadow-primary-600/20 whitespace-nowrap"
          >
            Subscribe Now
          </button>
        </form>
        <p className="text-slate-500 text-xs mt-4">By subscribing, you agree to our Privacy Policy and Terms of Service.</p>
      </div>
    </section>
  );
}
