import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <span className="text-2xl font-[var(--font-playfair)] italic font-bold tracking-tight text-white flex items-baseline gap-1">
                Rebel's <span className="text-primary-500 font-sans not-italic text-xl">Kart</span>
              </span>
            </Link>
            <p className="text-slate-400 mb-6 max-w-sm">
              The next generation of e-commerce powered by artificial intelligence. Shop smarter, not harder.
            </p>
            <div className="flex space-x-4">
              {['Twitter', 'Instagram', 'Facebook'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current rounded-sm opacity-80" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Shop</h3>
            <ul className="space-y-3">
              {['All Products', 'Deals', 'New Arrivals', 'Brands', 'Gift Cards'].map(link => (
                <li key={link}><a href="#" className="hover:text-primary-400 transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              {['Contact Us', 'FAQs', 'Shipping & Returns', 'Track Order', 'Size Guide'].map(link => (
                <li key={link}><a href="#" className="hover:text-primary-400 transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {['About Us', 'Careers', 'Press', 'Sustainability', 'Affiliates'].map(link => (
                <li key={link}><a href="#" className="hover:text-primary-400 transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">© 2026 Rebel's Kart. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
