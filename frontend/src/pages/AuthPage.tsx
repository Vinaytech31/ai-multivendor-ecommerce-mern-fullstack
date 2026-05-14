import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const AuthPage = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<'customer' | 'seller'>('customer');
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, perform authentication here
    
    if (role === 'customer') {
      navigate('/');
    } else {
      // Redirect to seller dashboard/admin page
      navigate('/seller/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <main className="flex-1 flex items-center justify-center pt-24 pb-16 px-4">
        <div className="w-full max-w-md">
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-slate-100 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100 rounded-bl-full -mr-16 -mt-16 opacity-50 pointer-events-none"></div>
            
            <div className="text-center mb-6 relative z-10">
              <h1 className="text-2xl font-display font-bold text-slate-900 mb-2">
                {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
              </h1>
              <p className="text-sm text-slate-500">
                {role === 'customer' 
                  ? 'Sign in to unlock personalized AI recommendations and exclusive deals.' 
                  : 'Manage your products, track orders, and boost your sales with AI.'}
              </p>
            </div>

            {/* Role Toggle */}
            <div className="flex p-1 bg-slate-100 rounded-xl mb-6 relative z-10">
              <button
                type="button"
                onClick={() => setRole('customer')}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                  role === 'customer' 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => setRole('seller')}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                  role === 'seller' 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Seller
              </button>
            </div>
            
            {mode === 'signin' && (
              <div className="space-y-4 mb-6 relative z-10">
                <button className="w-full border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-3 transition-colors">
                  <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Continue with Google
                </button>
                
                <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-3 transition-colors">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                  </svg>
                  Continue with Apple
                </button>
              </div>
            )}
            
            {mode === 'signin' && (
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="h-px bg-slate-200 flex-1"></div>
                <span className="text-xs text-slate-400 uppercase font-semibold">Or with email</span>
                <div className="h-px bg-slate-200 flex-1"></div>
              </div>
            )}
            
            <form className="space-y-4 relative z-10" onSubmit={handleSubmit}>
              {mode === 'signup' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="name">Full Name</label>
                  <input 
                    id="name"
                    type="text" 
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                    placeholder={role === 'customer' ? "Jane Doe" : "Business Name"}
                    required
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="email">Email Address</label>
                <input 
                  id="email"
                  type="email" 
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                  placeholder="name@example.com"
                  required
                />
              </div>
              <div>
                <div className="flex justify-between mb-1.5">
                  <label className="block text-sm font-medium text-slate-700" htmlFor="password">Password</label>
                  {mode === 'signin' && (
                    <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-700">Forgot?</a>
                  )}
                </div>
                <input 
                  id="password"
                  type="password" 
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all bg-slate-50 focus:bg-white"
                  placeholder="••••••••"
                  required
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-lg shadow-primary-600/25 mt-2"
              >
                {mode === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            </form>
            
            <div className="mt-8 text-center text-sm text-slate-500 relative z-10">
              {mode === 'signin' ? (
                <>Don't have an account? <button onClick={() => setMode('signup')} className="text-primary-600 font-semibold hover:underline">Sign up</button></>
              ) : (
                <>Already have an account? <button onClick={() => setMode('signin')} className="text-primary-600 font-semibold hover:underline">Sign in</button></>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
