import { Bookmark, Eye, MessageSquare, ArrowRight, Star } from 'lucide-react';
import { Article } from '../types';
import { motion } from 'motion/react';

interface NewsCardProps {
  article: Article;
  onNavigate: (view: string, articleId?: string) => void;
  layout?: 'grid' | 'row' | 'mini';
}

export default function NewsCard({ article, onNavigate, layout = 'grid' }: NewsCardProps) {
  
  const handleCardClick = () => {
    onNavigate('detail', article.id);
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Technology':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Sport':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Featured':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Culture':
        return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'Music':
        return 'bg-pink-50 text-pink-700 border-pink-100';
      case 'Politics':
        return 'bg-rose-50 text-rose-700 border-rose-100';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  if (layout === 'mini') {
    return (
      <div 
        onClick={handleCardClick}
        className="flex items-start space-x-3 cursor-pointer group border-b border-slate-100 pb-3 last:border-0 last:pb-0"
        id={`news-mini-card-${article.id}`}
      >
        <div className="w-16 h-16 rounded-md overflow-hidden shrink-0 bg-slate-100 relative">
          <img 
            src={article.image} 
            alt={article.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-[9px] uppercase font-bold text-blue-600 tracking-wider block mb-0.5">{article.category}</span>
          <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
            {article.title}
          </h4>
          <span className="text-[10px] text-slate-400 block mt-1 font-semibold">{article.date}</span>
        </div>
      </div>
    );
  }

  if (layout === 'row') {
    return (
      <motion.div 
        onClick={handleCardClick}
        whileHover={{ y: -2 }}
        className="flex flex-col sm:flex-row gap-5 bg-white p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all duration-300 cursor-pointer group"
        id={`news-row-card-${article.id}`}
      >
        <div className="w-full sm:w-44 h-36 rounded-lg overflow-hidden shrink-0 bg-slate-50 relative">
          <img 
            src={article.image} 
            alt={article.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-2.5 left-2.5">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border shadow-sm ${getCategoryColor(article.category)}`}>
              {article.category}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between flex-1 py-1">
          <div>
            <div className="flex items-center space-x-3 text-[10px] text-slate-400 font-bold mb-1.5 uppercase tracking-wide">
              <span>{article.date}</span>
              <span>•</span>
              <span>{article.readTime} Read</span>
            </div>
            
            <h3 className="text-sm sm:text-base font-extrabold text-slate-950 group-hover:text-blue-600 transition-colors leading-snug line-clamp-2 mb-2">
              {article.title}
            </h3>

            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed font-medium">
              {article.subtitle || article.content[0]}
            </p>
          </div>

          <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
            <div className="flex items-center space-x-2">
              <img src={article.authorImage} alt={article.author} className="w-5 h-5 rounded-full object-cover border border-slate-100" />
              <span className="text-[11px] font-bold text-slate-700">{article.author}</span>
            </div>
            
            <div className="flex items-center space-x-3 text-slate-400">
              <div className="flex items-center space-x-1">
                <MessageSquare className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold">{article.commentsCount}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Bookmark className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-500 transition-colors" />
                <span className="text-[10px] font-bold">{article.bookmarks}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      onClick={handleCardClick}
      whileHover={{ y: -4 }}
      className="flex flex-col bg-white rounded-xl border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group overflow-hidden"
      id={`news-grid-card-${article.id}`}
    >
      {/* Thumbnail */}
      <div className="h-48 overflow-hidden bg-slate-50 relative">
        <img 
          src={article.image} 
          alt={article.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border shadow-sm ${getCategoryColor(article.category)}`}>
            {article.category}
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-2.5">
          <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-bold uppercase tracking-wide">
            <span>{article.date}</span>
            <span>•</span>
            <span>{article.readTime} Read</span>
          </div>

          <h3 className="text-sm font-extrabold text-slate-950 group-hover:text-blue-600 transition-colors leading-snug line-clamp-2">
            {article.title}
          </h3>

          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed font-medium">
            {article.subtitle || article.content[0]}
          </p>
        </div>

        <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100">
          <div className="flex items-center space-x-2">
            <img src={article.authorImage} alt={article.author} className="w-6 h-6 rounded-full object-cover border border-slate-100" />
            <span className="text-xs font-bold text-slate-700">{article.author}</span>
          </div>

          <div className="flex items-center space-x-3 text-slate-400">
            <div className="flex items-center space-x-1">
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold">{article.comments.length || article.commentsCount}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Bookmark className="w-3.5 h-3.5 hover:text-blue-500 transition-colors" />
              <span className="text-[10px] font-bold">{article.bookmarks}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
