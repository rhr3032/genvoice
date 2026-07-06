import { useState, useEffect } from 'react';
import { ChevronRight, Filter, AlertCircle, LayoutGrid, List, Sparkles } from 'lucide-react';
import { Article } from '../types';
import { mockArticles } from '../data';
import NewsCard from './NewsCard';
import { motion, AnimatePresence } from 'motion/react';

interface NewsListViewProps {
  viewType: 'recent' | 'popular' | 'category';
  category?: string;
  searchQuery: string;
  onNavigate: (view: string, articleId?: string) => void;
  onCategorySelect?: (category: string) => void;
}

export default function NewsListView({ viewType, category, searchQuery, onNavigate, onCategorySelect }: NewsListViewProps) {
  const [activePage, setActivePage] = useState(1);
  const [layoutMode, setLayoutMode] = useState<'grid' | 'row'>('grid');
  const [localCategoryFilter, setLocalCategoryFilter] = useState<string>(category || 'All');

  // Sync category state with prop changes
  useEffect(() => {
    if (category) {
      setLocalCategoryFilter(category);
    } else {
      setLocalCategoryFilter('All');
    }
    setActivePage(1);
  }, [category, viewType]);

  const allCategories = ['All', 'Culture', 'Fashion', 'Featured', 'Food', 'Healthy Living', 'Technology', 'Sport', 'Music', 'Politics', 'Entertainment'];

  // Filter strategy
  const getFilteredArticles = () => {
    let result = [...mockArticles];

    // Filter by type: popular lists can be sorted by views, recent sorted by date order (or mock order)
    if (viewType === 'popular') {
      result.sort((a, b) => b.views - a.views);
    } else if (viewType === 'recent') {
      // In mock data they are already ordered, but we can simulate date order
      result.sort((a, b) => b.date.localeCompare(a.date));
    }

    // Filter by category selected
    if (localCategoryFilter !== 'All') {
      result = result.filter(art => art.category === localCategoryFilter);
    }

    // Filter by active search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(art => 
        art.title.toLowerCase().includes(q) || 
        art.category.toLowerCase().includes(q) ||
        art.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    return result;
  };

  const filtered = getFilteredArticles();

  // Simple Pagination Logic
  const itemsPerPage = 6;
  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const paginatedItems = filtered.slice((activePage - 1) * itemsPerPage, activePage * itemsPerPage);

  const getPageTitle = () => {
    if (viewType === 'popular') return 'Popular News Chronicles';
    if (viewType === 'recent') return 'Recent Headliners';
    if (localCategoryFilter !== 'All') return `${localCategoryFilter} Portal`;
    return 'Articles Catalog';
  };

  const getPageDescription = () => {
    if (viewType === 'popular') return 'Discover our most read, saved, and debated topics selected globally.';
    if (viewType === 'recent') return 'Check the latest live dispatches compiled by our active news desk.';
    return 'Browse our highly organized thematic journalism databases.';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in text-left" id="news-list-view">
      
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-1.5 text-xs text-slate-400 font-bold" id="list-breadcrumb">
        <span onClick={() => onNavigate('home')} className="hover:text-blue-600 cursor-pointer transition-colors">Home</span>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-800">{getPageTitle()}</span>
      </nav>

      {/* Header Segments */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
            {getPageTitle()} <Sparkles className="w-4 h-4 text-blue-600" />
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-semibold">{getPageDescription()}</p>
        </div>

        {/* Layout controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setLayoutMode('grid')}
            className={`p-2.5 rounded-md border transition-all cursor-pointer ${
              layoutMode === 'grid' 
                ? 'bg-blue-50 text-blue-600 border-blue-200 shadow-sm' 
                : 'bg-white text-slate-400 border-slate-200'
            }`}
            title="Grid Layout"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setLayoutMode('row')}
            className={`p-2.5 rounded-md border transition-all cursor-pointer ${
              layoutMode === 'row' 
                ? 'bg-blue-50 text-blue-600 border-blue-200 shadow-sm' 
                : 'bg-white text-slate-400 border-slate-200'
            }`}
            title="Row Layout"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Pills Slider Filter */}
      <div className="flex items-center space-x-2.5 overflow-x-auto pb-3.5 scrollbar-none" id="list-pills-filter">
        <div className="flex items-center space-x-1.5 bg-slate-50 p-1.5 rounded-md border border-slate-200 shrink-0">
          <Filter className="w-3.5 h-3.5 text-slate-500 ml-1.5" />
          <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider mr-1">Filter</span>
        </div>
        <div className="flex space-x-2 shrink-0">
          {allCategories.map(cat => {
            const isActive = localCategoryFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setLocalCategoryFilter(cat);
                  setActivePage(1);
                  if (onCategorySelect && cat !== 'All') {
                    onCategorySelect(cat);
                  }
                }}
                className={`text-xs font-bold px-4 py-2 rounded-md border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid display list */}
      <div className="min-h-[400px]">
        {paginatedItems.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 rounded-xl border border-dashed border-slate-200 space-y-4">
            <AlertCircle className="w-12 h-12 text-slate-300 mx-auto" />
            <div>
              <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">No matching stories found</h4>
              <p className="text-xs text-slate-400 mt-1 font-semibold">Try relaxing your category filter or clearing your search term.</p>
            </div>
            <button
              onClick={() => { setLocalCategoryFilter('All'); }}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md text-xs uppercase cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className={
            layoutMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
              : "space-y-4"
          }>
            {paginatedItems.map(art => (
              <div key={art.id}>
                <NewsCard article={art} onNavigate={onNavigate} layout={layoutMode} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pagination Bar (1, 2, 3 ... 9, Next) */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2.5 pt-8 border-t border-slate-200" id="list-pagination-bar">
          
          {Array.from({ length: totalPages }).map((_, idx) => {
            const pageNum = idx + 1;
            const isActive = activePage === pageNum;
            return (
              <button
                key={pageNum}
                onClick={() => {
                  setActivePage(pageNum);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-10 h-10 rounded-md border text-xs font-black transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            disabled={activePage === totalPages}
            onClick={() => {
              setActivePage(p => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-4.5 h-10 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300 rounded-md text-xs font-black transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Next
          </button>
        </div>
      )}

    </div>
  );
}
