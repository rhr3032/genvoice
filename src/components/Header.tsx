import React, { useState } from 'react';
import { Search, ChevronDown, Menu, X, User, Bell, Newspaper, Globe, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string, articleId?: string) => void;
  onSearch: (query: string) => void;
  searchQuery: string;
}

export default function Header({ currentView, onNavigate, onSearch, searchQuery }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [username, setUsername] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const categories = ['Culture', 'Fashion', 'Featured', 'Food', 'Healthy Living', 'Technology'];

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      setIsLoggedIn(true);
      setShowSignInModal(false);
    }
  };

  const navClasses = (view: string) => 
    `text-sm font-semibold transition-colors duration-200 cursor-pointer ${
      currentView === view 
        ? 'text-blue-600 border-b-2 border-blue-600 pb-1' 
        : 'text-slate-600 hover:text-blue-600'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm" id="genvoice-main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            onClick={() => onNavigate('home')} 
            className="flex items-center space-x-2 cursor-pointer select-none"
            id="logo-container"
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
              <Globe className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-800">
              GEN<span className="text-blue-600">VOICE</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" id="desktop-navbar">
            <span onClick={() => onNavigate('home')} className={navClasses('home')}>
              Home
            </span>
            <span onClick={() => onNavigate('recent')} className={navClasses('recent')}>
              Recent News
            </span>
            <span onClick={() => onNavigate('popular')} className={navClasses('popular')}>
              Popular News
            </span>

            {/* Categories Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setCategoriesOpen(!categoriesOpen)}
                onBlur={() => setTimeout(() => setCategoriesOpen(false), 200)}
                className="flex items-center space-x-1 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
                id="categories-dropdown-btn"
              >
                <span>Categories</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${categoriesOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {categoriesOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 mt-2 w-48 rounded-lg bg-white p-2 shadow-lg border border-slate-200 z-50"
                  >
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => {
                          onSearch(category);
                          onNavigate('popular');
                          setCategoriesOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-blue-600 rounded-md transition-colors"
                      >
                        {category}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <span onClick={() => onNavigate('about')} className={navClasses('about')}>
              About Us
            </span>
            <span onClick={() => onNavigate('contact')} className={navClasses('contact')}>
              Contact Us
            </span>
          </nav>

          {/* Search bar & User Profile/Sign In */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search articles..."
                className="block w-64 pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
              />
              {searchQuery && (
                <button 
                  onClick={() => onSearch('')} 
                  className="absolute right-3 top-3 text-xs text-slate-400 hover:text-slate-600 font-semibold"
                >
                  Clear
                </button>
              )}
            </div>

            {isLoggedIn ? (
              <div className="flex items-center space-x-3 bg-blue-50 px-4 py-2 rounded-lg border border-blue-100">
                <div className="w-8 h-8 rounded-md bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                  {username[0].toUpperCase()}
                </div>
                <span className="text-sm font-semibold text-slate-800">{username}</span>
                <button 
                  onClick={() => { setIsLoggedIn(false); setUsername(''); }}
                  className="text-xs text-red-600 hover:underline font-semibold"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowSignInModal(true)}
                className="px-5 py-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-semibold shadow-sm text-sm cursor-pointer"
                id="sign-in-btn"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Hamburger Menu Mobile */}
          <div className="flex items-center md:hidden space-x-3">
            <div className="relative max-w-xs">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search..."
                className="w-32 px-3 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-xs focus:outline-none"
              />
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 rounded-lg focus:outline-none"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
            id="mobile-drawer"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              <button
                onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
                className="block w-full text-left py-2 text-base font-semibold text-slate-800 hover:text-blue-600"
              >
                Home
              </button>
              <button
                onClick={() => { onNavigate('recent'); setMobileMenuOpen(false); }}
                className="block w-full text-left py-2 text-base font-semibold text-slate-800 hover:text-blue-600"
              >
                Recent News
              </button>
              <button
                onClick={() => { onNavigate('popular'); setMobileMenuOpen(false); }}
                className="block w-full text-left py-2 text-base font-semibold text-slate-800 hover:text-blue-600"
              >
                Popular News
              </button>

              <div className="border-t border-slate-100 pt-2">
                <span className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Categories</span>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map(c => (
                    <button
                      key={c}
                      onClick={() => {
                        onSearch(c);
                        onNavigate('popular');
                        setMobileMenuOpen(false);
                      }}
                      className="text-left py-1 text-sm text-slate-600 hover:text-blue-600 font-medium"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3">
                <button
                  onClick={() => { onNavigate('about'); setMobileMenuOpen(false); }}
                  className="block w-full text-left py-2 text-base font-semibold text-slate-800 hover:text-blue-600"
                >
                  About Us
                </button>
                <button
                  onClick={() => { onNavigate('contact'); setMobileMenuOpen(false); }}
                  className="block w-full text-left py-2 text-base font-semibold text-slate-800 hover:text-blue-600"
                >
                  Contact Us
                </button>
              </div>

              <div className="border-t border-slate-100 pt-3">
                {isLoggedIn ? (
                  <div className="flex flex-col space-y-2">
                    <span className="text-sm font-semibold text-slate-800">Signed in as: {username}</span>
                    <button
                      onClick={() => { setIsLoggedIn(false); setUsername(''); setMobileMenuOpen(false); }}
                      className="w-full text-center py-2 bg-red-50 text-red-600 rounded-md text-sm font-bold"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => { setShowSignInModal(true); setMobileMenuOpen(false); }}
                    className="w-full text-center py-2 bg-blue-600 text-white rounded-md font-bold text-sm"
                  >
                    Sign In
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Login Modal */}
      <AnimatePresence>
        {showSignInModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl p-8 max-w-sm w-full shadow-xl border border-slate-200 relative"
            >
              <button 
                onClick={() => setShowSignInModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-blue-50 text-blue-600 mb-3">
                  <User className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-950">Sign In to GenVoice</h3>
                <p className="text-xs text-slate-500 mt-1 font-medium">Unlock comments, tracking, and customized feeds.</p>
              </div>

              <form onSubmit={handleSignIn} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">Username</label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. ReaderPro"
                    className="w-full px-4 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full px-4 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-bold text-sm shadow-sm"
                >
                  Sign In
                </button>
              </form>

              <div className="mt-4 text-center">
                <span className="text-[10px] text-slate-400 font-semibold">Default Credentials: Enter any Username</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
