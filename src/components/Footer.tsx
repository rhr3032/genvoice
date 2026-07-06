import React, { useState } from 'react';
import { Newspaper, Send, Facebook, Twitter, Instagram, Youtube, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FooterProps {
  onNavigate: (view: string) => void;
  onCategorySelect: (category: string) => void;
}

export default function Footer({ onNavigate, onCategorySelect }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const categories = ['Culture', 'Fashion', 'Featured', 'Food', 'Healthy Living', 'Technology'];
  const quickLinks = [
    { label: 'Home', view: 'home' },
    { label: 'Recent News', view: 'recent' },
    { label: 'Popular News', view: 'popular' },
    { label: 'About Us', view: 'about' },
    { label: 'Contact Us', view: 'contact' }
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800" id="genvoice-main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Segment: Brand & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-800">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center space-x-2 cursor-pointer select-none" onClick={() => onNavigate('home')}>
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
                <Newspaper className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                GEN<span className="text-blue-500">VOICE</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              GEN VOICE is an independent modern journalism platform delivering verified breaking reports, interactive widgets, sports, culture, and design insights globally.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="p-2.5 bg-slate-800 hover:bg-blue-600 hover:text-white rounded-lg transition-all text-slate-400">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-slate-800 hover:bg-sky-500 hover:text-white rounded-lg transition-all text-slate-400">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-slate-800 hover:bg-pink-600 hover:text-white rounded-lg transition-all text-slate-400">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-slate-800 hover:bg-red-600 hover:text-white rounded-lg transition-all text-slate-400">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 bg-slate-800/40 p-6 sm:p-8 rounded-xl border border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400 flex items-center gap-1.5 mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Newsletter subscription
              </span>
              <h3 className="text-xl font-extrabold text-white">Stay Tuned With Daily Stories</h3>
              <p className="text-xs text-slate-400 mt-1">Get custom-curated digests, expert analyses, and trending sports standings direct to your inbox.</p>
            </div>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-slate-500"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span>Subscribe</span>
                <Send className="w-4 h-4" />
              </button>
            </form>

            <AnimatePresence>
              {subscribed && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 text-emerald-400 text-xs font-semibold"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Success! You have joined the GEN VOICE notification queue.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Middle Segment: Nav Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16">
          <div>
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest mb-4 border-l-2 border-blue-500 pl-2">Categories</h4>
            <ul className="space-y-2.5 text-sm text-slate-400 font-medium">
              {categories.map(cat => (
                <li key={cat}>
                  <button 
                    onClick={() => onCategorySelect(cat)} 
                    className="hover:text-blue-400 hover:underline transition-all text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest mb-4 border-l-2 border-blue-500 pl-2">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-slate-400 font-medium">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <button 
                    onClick={() => onNavigate(link.view)} 
                    className="hover:text-blue-400 hover:underline transition-all text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest mb-4 border-l-2 border-blue-500 pl-2">Latest Topics</h4>
            <ul className="space-y-2.5 text-sm text-slate-400 font-medium">
              <li>
                <span className="block text-xs text-blue-400 font-bold">Technology</span>
                <a href="#" className="hover:text-white transition-all text-xs line-clamp-1">Impact of tech on workplaces</a>
              </li>
              <li>
                <span className="block text-xs text-blue-400 font-bold">Design</span>
                <a href="#" className="hover:text-white transition-all text-xs line-clamp-1">12 UX Design Trends For Mobile</a>
              </li>
              <li>
                <span className="block text-xs text-blue-400 font-bold">Food</span>
                <a href="#" className="hover:text-white transition-all text-xs line-clamp-1">Is Lasagna Actually Pasta Cake?</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-extrabold uppercase tracking-widest mb-4 border-l-2 border-blue-500 pl-2">Contact Info</h4>
            <ul className="space-y-3 text-sm text-slate-400 font-medium">
              <li>
                <span className="block text-xs text-slate-500 font-bold">Headquarters</span>
                <span className="text-xs">100 Pine Street, San Francisco, CA</span>
              </li>
              <li>
                <span className="block text-xs text-slate-500 font-bold">Direct Email</span>
                <span className="text-xs">contact@genvoice.com</span>
              </li>
              <li>
                <span className="block text-xs text-slate-500 font-bold">Live Desk Hotline</span>
                <span className="text-xs">+1 (555) 300-8800</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <span>&copy; 2026 GEN VOICE portal. Made with React, Tailwind & Framer Motion.</span>
          <div className="flex items-center space-x-1">
            <span>Designed for ultimate pixel-perfection with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>& optimized loading speed.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
