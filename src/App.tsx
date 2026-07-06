/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import DetailView from './components/DetailView';
import NewsListView from './components/NewsListView';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [activeArticleId, setActiveArticleId] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleNavigate = (view: string, articleId?: string) => {
    setCurrentView(view);
    if (articleId) {
      setActiveArticleId(articleId);
    }
    // Auto scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategorySelect = (category: string) => {
    setActiveCategory(category);
    setCurrentView('category');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  // Select the appropriate view based on routing state
  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <HomeView 
            onNavigate={handleNavigate} 
            onCategorySelect={handleCategorySelect}
            searchQuery={searchQuery}
          />
        );
      case 'recent':
        return (
          <NewsListView 
            viewType="recent" 
            searchQuery={searchQuery} 
            onNavigate={handleNavigate} 
            onCategorySelect={handleCategorySelect}
          />
        );
      case 'popular':
        return (
          <NewsListView 
            viewType="popular" 
            searchQuery={searchQuery} 
            onNavigate={handleNavigate} 
            onCategorySelect={handleCategorySelect}
          />
        );
      case 'category':
        return (
          <NewsListView 
            viewType="category" 
            category={activeCategory} 
            searchQuery={searchQuery} 
            onNavigate={handleNavigate} 
            onCategorySelect={handleCategorySelect}
          />
        );
      case 'about':
        return <AboutView onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactView onNavigate={handleNavigate} />;
      case 'detail':
        return <DetailView articleId={activeArticleId} onNavigate={handleNavigate} />;
      default:
        return (
          <HomeView 
            onNavigate={handleNavigate} 
            onCategorySelect={handleCategorySelect} 
            searchQuery={searchQuery}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-blue-100 selection:text-blue-900" id="genvoice-app-root">
      
      {/* 1. Sticky Navigation Header */}
      <Header 
        currentView={currentView} 
        onNavigate={handleNavigate} 
        onSearch={handleSearch}
        searchQuery={searchQuery}
      />

      {/* 2. Main content area with AnimatePresence Page Transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView + (currentView === 'detail' ? activeArticleId : '') + (currentView === 'category' ? activeCategory : '')}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Global Footer */}
      <Footer 
        onNavigate={handleNavigate} 
        onCategorySelect={handleCategorySelect}
      />

    </div>
  );
}
