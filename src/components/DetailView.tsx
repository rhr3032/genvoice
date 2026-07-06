import { useState, useEffect } from 'react';
import { 
  ChevronRight, Bookmark, Share2, Eye, Calendar, Clock, ArrowLeft, 
  MessageSquare, Heart, ThumbsUp, Sparkles, AlertCircle, Copy, Check 
} from 'lucide-react';
import { Article, Comment } from '../types';
import { mockArticles } from '../data';
import CommentsSection from './CommentsSection';
import NewsCard from './NewsCard';
import { motion, AnimatePresence } from 'motion/react';

interface DetailViewProps {
  articleId: string;
  onNavigate: (view: string, articleId?: string) => void;
}

export default function DetailView({ articleId, onNavigate }: DetailViewProps) {
  const [article, setArticle] = useState<Article | null>(null);
  const [likesCount, setLikesCount] = useState(142);
  const [hasLiked, setHasLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  // Sync state with selected article
  useEffect(() => {
    const found = mockArticles.find(a => a.id === articleId);
    if (found) {
      setArticle(found);
      // Generate some unique views/likes
      setLikesCount(found.bookmarks * 2 + 10);
      setHasLiked(false);
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [articleId]);

  const handleLike = () => {
    if (hasLiked) {
      setLikesCount(prev => prev - 1);
    } else {
      setLikesCount(prev => prev + 1);
    }
    setHasLiked(!hasLiked);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleAddComment = (newComment: Comment, parentId?: string) => {
    if (!article) return;

    if (parentId) {
      // Find parent comment and append reply
      const updatedComments = article.comments.map(c => {
        if (c.id === parentId) {
          return {
            ...c,
            replies: [...(c.replies || []), newComment]
          };
        }
        return c;
      });
      setArticle({ ...article, comments: updatedComments, commentsCount: article.commentsCount + 1 });
    } else {
      // Add top level comment
      setArticle({
        ...article,
        comments: [newComment, ...article.comments],
        commentsCount: article.commentsCount + 1
      });
    }
  };

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
        <h3 className="text-xl font-bold text-gray-900">Article Not Found</h3>
        <button 
          onClick={() => onNavigate('home')}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold"
        >
          Back Home
        </button>
      </div>
    );
  }

  // Related articles (filtered by category)
  const relatedArticles = mockArticles
    .filter(a => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-in" id="article-detail-view">
      
      {/* 1. Navigation / Breadcrumb */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <nav className="flex items-center space-x-1.5 text-xs text-slate-400 font-bold">
          <span onClick={() => onNavigate('home')} className="hover:text-blue-600 cursor-pointer transition-colors">Home</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-500 cursor-pointer hover:text-blue-600" onClick={() => onNavigate('popular')}>{article.category}</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-800 truncate max-w-[200px] sm:max-w-xs">{article.title}</span>
        </nav>

        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center space-x-1 text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side: Major content stream (8 cols) */}
        <article className="lg:col-span-8 space-y-8">
          
          {/* Article Header Details */}
          <div className="space-y-4">
            <span className="inline-flex items-center bg-blue-50 text-blue-600 text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-md border border-blue-100 shadow-sm">
              {article.category}
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-950 leading-tight">
              {article.title}
            </h1>
            
            {article.subtitle && (
              <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-semibold italic">
                {article.subtitle}
              </p>
            )}

            {/* Author info box */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-y border-slate-200 py-4">
              <div className="flex items-center space-x-3.5">
                <img 
                  src={article.authorImage} 
                  alt={article.author} 
                  className="w-12 h-12 rounded-full object-cover border border-slate-100 shadow-sm"
                />
                <div>
                  <span className="text-sm font-black text-slate-900 block leading-tight">{article.author}</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    {article.authorRole || 'GEN Creator'}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-5 text-xs text-slate-400 font-bold flex-wrap">
                <div className="flex items-center space-x-1.5">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span>{article.date}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span>{article.readTime} Read</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Eye className="w-4 h-4 text-blue-500" />
                  <span>{article.views + 120} views</span>
                </div>
              </div>
            </div>
          </div>

          {/* Large main post image */}
          <div className="aspect-video rounded-xl overflow-hidden shadow-sm bg-slate-100 relative">
            <img 
              src={article.image} 
              alt={article.imageAlt} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 right-4 bg-slate-950/80 text-white text-[10px] font-bold px-3 py-1 rounded-md">
              Photo: Unsplash Creator Library
            </div>
          </div>

          {/* Article Paragraphs with Premium Typography */}
          <div className="prose max-w-none text-xs sm:text-sm text-slate-700 space-y-6 leading-relaxed">
            {article.content.map((paragraph, index) => (
              <p key={index} className="font-medium">
                {paragraph}
              </p>
            ))}

            {/* Pull Quote */}
            <div className="p-6 sm:p-8 bg-blue-50 border-l-4 border-blue-600 rounded-r-xl my-6">
              <p className="text-sm sm:text-base font-bold text-blue-950 italic">
                "{article.pullQuote || 'Travel, design, and high technology merge to redefine our standard boundaries daily.'}"
              </p>
              <span className="block text-[10px] font-black uppercase text-blue-600 tracking-wider mt-3">
                — {article.author}, Featured Desk
              </span>
            </div>

            <p className="font-medium">
              Not only do visitors to a bed and breakfast get a unique perspective on the place they are visiting, they have options for special packages not available in other hotel settings. Bed and breakfasts can partner easily with local businesses for a smoothly organized and highly personalized vacation experience.
            </p>
          </div>

          {/* Social Reactions & Rating tools */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200">
            <div className="flex items-center space-x-2">
              <button 
                onClick={handleLike}
                className={`px-4 py-2 rounded-md text-xs font-black uppercase tracking-wider flex items-center gap-1.5 border transition-all cursor-pointer ${
                  hasLiked 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm' 
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>{likesCount} Likes</span>
              </button>

              <button className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-md text-xs font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer">
                <Bookmark className="w-3.5 h-3.5 text-slate-400" />
                <span>Bookmark ({article.bookmarks})</span>
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <button 
                onClick={handleCopyLink}
                className="p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md text-slate-500 hover:text-blue-600 transition-colors relative cursor-pointer"
                title="Copy Link"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <AnimatePresence>
                  {copied && (
                    <motion.span 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute bottom-full mb-2 right-0 bg-slate-900 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow"
                    >
                      Copied!
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <button className="p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md text-slate-500 hover:text-blue-600 transition-colors cursor-pointer" title="Share Article">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Comments Block */}
          <CommentsSection comments={article.comments} onAddComment={handleAddComment} />

        </article>

        {/* Right Side: Curated Related Articles Side Rail (4 cols) */}
        <div className="lg:col-span-4 space-y-6" id="detail-side-rail">
          
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-5">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block border-b border-slate-100 pb-2">
              Related Articles
            </span>

            {relatedArticles.length === 0 ? (
              <p className="text-xs text-slate-400 font-bold text-center py-4">No related category posts found.</p>
            ) : (
              <div className="space-y-4">
                {relatedArticles.map(art => (
                  <div key={art.id}>
                    <NewsCard article={art} onNavigate={onNavigate} layout="row" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Ad segment */}
          <div className="bg-slate-900 rounded-xl p-6 text-white text-center space-y-4 border border-slate-850 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl pointer-events-none"></div>
            <span className="text-[9px] uppercase font-bold text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded inline-block">Sponsored</span>
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400">Unlock Premium Creator Pass</h4>
            <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">Ad-free reading, custom dashboards, and PDF summaries of standings.</p>
            <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md text-xs uppercase tracking-wide cursor-pointer transition-colors shadow-sm">
              Upgrade $4.99/mo
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
