import React, { useState, useEffect } from 'react';
import { 
  Flame, ArrowRight, Video, Mail, Facebook, Twitter, Youtube, Instagram, 
  ChevronRight, Bookmark, ArrowUpRight, Check, Sparkles, UserPlus, UserCheck 
} from 'lucide-react';
import { Article, Author, VideoItem } from '../types';
import { mockArticles, mockAuthors, topVideos, breakingNews } from '../data';
import NewsCard from './NewsCard';
import AdBanner from './AdBanner';
import WeatherWidget from './WeatherWidget';
import StandingsWidget from './StandingsWidget';
import { motion, AnimatePresence } from 'motion/react';

interface HomeViewProps {
  onNavigate: (view: string, articleId?: string) => void;
  onCategorySelect: (category: string) => void;
  searchQuery: string;
}

export default function HomeView({ onNavigate, onCategorySelect, searchQuery }: HomeViewProps) {
  const [currentVideo, setCurrentVideo] = useState<VideoItem>(topVideos[0]);
  const [breakingIdx, setBreakingIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsSubscribed, setNewsSubscribed] = useState(false);
  const [writers, setWriters] = useState<Author[]>(mockAuthors.slice(0, 5));

  // Cycle breaking news ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setBreakingIdx((prev) => (prev + 1) % breakingNews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleSubscribeNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsSubscribed(false), 5000);
    }
  };

  const toggleFollowWriter = (id: string) => {
    setWriters(prev => prev.map(w => {
      if (w.id === id) {
        return { ...w, isFollowing: !w.isFollowing };
      }
      return w;
    }));
  };

  // Filter items based on possible search queries passed from Header
  const getFilteredArticles = () => {
    if (!searchQuery.trim()) return mockArticles;
    const q = searchQuery.toLowerCase();
    return mockArticles.filter(art => 
      art.title.toLowerCase().includes(q) || 
      art.category.toLowerCase().includes(q) ||
      art.tags.some(t => t.toLowerCase().includes(q))
    );
  };

  const filtered = getFilteredArticles();

  // Find specifically curated items (falling back gracefully if search modifies lists)
  const heroArticle = filtered.find(a => a.id === 'art-1') || filtered[0];
  const sideArticles = filtered.filter(a => a.id !== heroArticle?.id).slice(0, 3);
  const sportArticles = filtered.filter(a => a.category === 'Sport').slice(0, 3);
  const musicArticles = filtered.filter(a => a.category === 'Music').slice(0, 4);
  const politicsArticles = filtered.filter(a => a.category === 'Politics' || a.category === 'Business').slice(0, 3);
  const entertainmentArticles = filtered.filter(a => a.category === 'Entertainment').slice(0, 6);
  const techArticles = filtered.filter(a => a.category === 'Technology' && a.id !== 'art-1').slice(0, 3);

  // Styled Category pills
  const tags = [
    { name: 'Food', label: '#Food' },
    { name: 'Featured', label: '#Featured' },
    { name: 'Sport', label: '#Sport' },
    { name: 'Music', label: '#Music' },
    { name: 'Technology', label: '#Technology' },
    { name: 'Culture', label: '#Culture' },
    { name: 'Fashion', label: '#Fashion' },
    { name: 'Healthy Living', label: '#Health' }
  ];

  return (
    <div className="space-y-12" id="home-view-container">
      
      {/* 1. Breaking News Ticker */}
      <div className="bg-red-50 border-y border-red-100 py-3.5" id="breaking-news-ticker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center space-x-4">
          <span className="shrink-0 bg-red-600 text-white text-[10px] sm:text-xs font-black uppercase tracking-widest px-3 py-1 rounded-md flex items-center gap-1.5 animate-pulse shadow-sm">
            <Flame className="w-3 sm:w-3.5 h-3 sm:h-3.5 fill-white" /> Breaking News
          </span>
          <div className="flex-1 overflow-hidden min-w-0 h-5 relative">
            <AnimatePresence mode="wait">
              <motion.p
                key={breakingIdx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="text-xs sm:text-sm font-semibold text-red-950 truncate hover:underline cursor-pointer"
                onClick={() => onNavigate('recent')}
              >
                {breakingNews[breakingIdx]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* 2. Main Hero Grid */}
        {heroArticle && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="hero-articles-section">
            
            {/* Big Hero Left Card */}
            <div 
              onClick={() => onNavigate('detail', heroArticle.id)}
              className="lg:col-span-8 group cursor-pointer space-y-4"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden shadow-sm bg-slate-100">
                <img 
                  src={heroArticle.image} 
                  alt={heroArticle.imageAlt} 
                  className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-6 sm:p-10">
                  <span className="inline-flex items-center self-start bg-blue-600 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-md mb-4 shadow-sm">
                    {heroArticle.category}
                  </span>
                  <h2 className="text-xl sm:text-3xl font-black text-white leading-tight group-hover:text-blue-200 transition-colors">
                    {heroArticle.title}
                  </h2>
                  <div className="flex items-center space-x-4 mt-6 text-xs text-white/80 font-semibold">
                    <div className="flex items-center space-x-2">
                      <img src={heroArticle.authorImage} alt={heroArticle.author} className="w-6 h-6 rounded-full object-cover border border-white/20" />
                      <span>{heroArticle.author}</span>
                    </div>
                    <span>•</span>
                    <span>{heroArticle.date}</span>
                    <span>•</span>
                    <span>{heroArticle.readTime} read</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Articles Right Column */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-6" id="hero-side-articles">
              <div className="border-b border-slate-200 pb-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 border-l-2 border-blue-600 pl-2">
                  Trending Stories
                </h3>
              </div>
              <div className="flex-1 space-y-5">
                {sideArticles.map(art => (
                  <div 
                    key={art.id}
                    onClick={() => onNavigate('detail', art.id)}
                    className="flex space-x-4 group cursor-pointer pb-4 border-b border-slate-100 last:border-0 last:pb-0"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-slate-50 relative">
                      <img 
                        src={art.image} 
                        alt={art.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 min-w-0 py-0.5 flex flex-col justify-between">
                      <span className="text-[9px] uppercase font-bold text-blue-600 tracking-wider">{art.category}</span>
                      <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-all leading-snug line-clamp-2">
                        {art.title}
                      </h4>
                      <span className="text-[10px] text-slate-400 font-semibold">{art.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </section>
        )}

        {/* 3. Popular Categories tags bar */}
        <section className="bg-white border border-slate-200 p-4 rounded-xl flex flex-wrap items-center justify-center gap-3" id="categories-tag-bar">
          <span className="text-xs font-black text-slate-800 uppercase tracking-widest mr-2">Popular Categories:</span>
          {tags.map(tag => (
            <button
              key={tag.name}
              onClick={() => onCategorySelect(tag.name)}
              className="text-xs font-bold text-slate-700 bg-slate-50 hover:bg-blue-600 hover:text-white px-4 py-2 rounded-md border border-slate-200 transition-all cursor-pointer shadow-sm hover:-translate-y-0.5 active:translate-y-0"
            >
              {tag.label}
            </button>
          ))}
        </section>

        {/* 4. Sport spotlight section */}
        <section className="space-y-6" id="sport-spotlight-section">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
              <span className="w-2 h-4 bg-emerald-500 rounded-sm inline-block"></span> Sport Spotlight
            </h3>
            <button 
              onClick={() => onCategorySelect('Sport')}
              className="text-xs font-black text-blue-600 hover:text-blue-800 transition-all flex items-center gap-1 cursor-pointer"
            >
              <span>Show All</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sportArticles.map(art => (
              <div key={art.id}>
                <NewsCard article={art} onNavigate={onNavigate} />
              </div>
            ))}
          </div>
        </section>

        {/* 5. Banner Ad Segment */}
        <AdBanner />

        {/* 6. Dynamic Video News Section */}
        <section className="bg-slate-900 p-6 sm:p-8 rounded-xl text-white space-y-6 shadow-sm relative overflow-hidden" id="video-news-hub">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-sm sm:text-base font-black uppercase tracking-widest text-white flex items-center gap-2.5">
              <Video className="w-5 h-5 text-red-500 animate-pulse" /> Video News Channel
            </h3>
            <span className="text-[10px] bg-red-600 font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span> Live Broadcast
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Video Player Left */}
            <div className="lg:col-span-8 space-y-4">
              <div className="aspect-video bg-black rounded-lg overflow-hidden border border-white/10 relative group shadow-inner">
                <video 
                  key={currentVideo.id}
                  src={currentVideo.videoUrl} 
                  controls 
                  autoPlay={false}
                  poster={currentVideo.thumbnail}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-red-400 bg-red-950/40 px-2 py-0.5 rounded border border-red-900/20">
                  {currentVideo.category}
                </span>
                <h4 className="text-base font-bold text-white mt-1.5 leading-snug">{currentVideo.title}</h4>
                <p className="text-xs text-slate-400 mt-1 font-medium">Duration: {currentVideo.duration} mins • Streaming in full HD with HTML5 codecs.</p>
              </div>
            </div>

            {/* Video Playlist Right */}
            <div className="lg:col-span-4 flex flex-col space-y-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/35 block pb-1 border-b border-white/5">
                Up Next / Playlist
              </span>
              <div className="flex-1 overflow-y-auto max-h-[350px] space-y-3 pr-2 scrollbar-thin scrollbar-thumb-white/10">
                {topVideos.map(vid => {
                  const isActive = vid.id === currentVideo.id;
                  return (
                    <button
                      key={vid.id}
                      onClick={() => setCurrentVideo(vid)}
                      className={`w-full flex items-start text-left p-2.5 rounded-lg border transition-all gap-3 cursor-pointer ${
                        isActive 
                          ? 'bg-blue-600 border-blue-500 shadow-sm' 
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <div className="w-16 h-12 rounded-md overflow-hidden shrink-0 bg-black/40 relative border border-white/5">
                        <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover" />
                        <span className="absolute bottom-1 right-1 bg-black/85 text-[9px] font-bold text-white px-1 rounded">
                          {vid.duration}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className={`text-[9px] uppercase font-bold block ${isActive ? 'text-blue-100 font-extrabold' : 'text-blue-400'}`}>
                          {vid.category}
                        </span>
                        <h5 className="text-xs font-bold text-white leading-snug line-clamp-2 mt-0.5">
                          {vid.title}
                        </h5>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        </section>

        {/* 7. Triple Column Layout: Newsletter/Follows + Politics + Standings */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8" id="triple-column-segment">
          
          {/* Column A: Newsletter & Follows (lg:span-4) */}
          <div className="lg:col-span-4 space-y-8 flex flex-col justify-between" id="side-utilities-column">
            
            {/* Daily Newsletter card */}
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 space-y-4">
              <div className="inline-flex p-2.5 bg-blue-100 text-blue-600 rounded-lg shadow-sm">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">GEN Newsletter</h4>
                <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">Get the premier headlines filtered by editorial guidelines directly to your desk.</p>
              </div>

              <form onSubmit={handleSubscribeNewsletter} className="space-y-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-md text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
                >
                  Join List
                </button>
              </form>

              <AnimatePresence>
                {newsSubscribed && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1 text-emerald-600 text-xs font-bold animate-fade-in"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Registered in local buffer!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Social Connected follower statistics */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block border-b border-slate-100 pb-2">
                Stay Connected
              </span>
              <div className="grid grid-cols-2 gap-3">
                <a href="#" className="flex items-center space-x-2.5 p-2 bg-blue-50 hover:bg-blue-100/50 rounded-lg text-blue-600 transition-colors">
                  <Facebook className="w-4 h-4 fill-blue-600" />
                  <div>
                    <span className="text-[10px] font-black text-slate-900 block leading-tight">27k</span>
                    <span className="text-[9px] text-slate-400 font-bold">Followers</span>
                  </div>
                </a>
                <a href="#" className="flex items-center space-x-2.5 p-2 bg-sky-50 hover:bg-sky-100/50 rounded-lg text-sky-500 transition-colors">
                  <Twitter className="w-4 h-4 fill-sky-500" />
                  <div>
                    <span className="text-[10px] font-black text-slate-900 block leading-tight">142k</span>
                    <span className="text-[9px] text-slate-400 font-bold">Followers</span>
                  </div>
                </a>
                <a href="#" className="flex items-center space-x-2.5 p-2 bg-red-50 hover:bg-red-100/50 rounded-lg text-red-600 transition-colors">
                  <Youtube className="w-4 h-4 fill-red-600" />
                  <div>
                    <span className="text-[10px] font-black text-slate-900 block leading-tight">68k</span>
                    <span className="text-[9px] text-slate-400 font-bold">Subscribers</span>
                  </div>
                </a>
                <a href="#" className="flex items-center space-x-2.5 p-2 bg-pink-50 hover:bg-pink-100/50 rounded-lg text-pink-600 transition-colors">
                  <Instagram className="w-4 h-4" />
                  <div>
                    <span className="text-[10px] font-black text-slate-900 block leading-tight">95k</span>
                    <span className="text-[9px] text-slate-400 font-bold">Followers</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Category Statistics counters */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block border-b border-slate-100 pb-2">
                Active Topics
              </span>
              <div className="space-y-1.5 text-xs font-semibold">
                {[
                  { name: 'Technology', count: 12 },
                  { name: 'Featured', count: 8 },
                  { name: 'Sport', count: 15 },
                  { name: 'Music', count: 6 },
                  { name: 'Culture', count: 9 }
                ].map((item) => (
                  <button
                    key={item.name}
                    onClick={() => onCategorySelect(item.name)}
                    className="w-full flex items-center justify-between p-2 rounded-md hover:bg-slate-50 text-slate-600 hover:text-blue-600 transition-colors"
                  >
                    <span>{item.name}</span>
                    <span className="text-[10px] bg-blue-50 text-blue-600 font-extrabold px-2.5 py-0.5 rounded-md">{item.count}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Column B: Politics segment (lg:span-4) */}
          <div className="lg:col-span-4 space-y-6" id="politics-news-column">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-1.5">
                <span className="w-2 h-4 bg-blue-600 rounded-sm"></span> Politics & Business
              </h3>
              <button 
                onClick={() => onCategorySelect('Politics')}
                className="text-xs font-bold text-slate-400 hover:text-blue-600 font-semibold"
              >
                All
              </button>
            </div>

            <div className="space-y-4">
              {politicsArticles.map(art => (
                <div key={art.id}>
                  <NewsCard article={art} onNavigate={onNavigate} layout="row" />
                </div>
              ))}
              {politicsArticles.length === 0 && (
                <span className="text-xs text-slate-400 font-bold block text-center py-4">No active politics articles.</span>
              )}
            </div>
          </div>

          {/* Column C: Club standings widget (lg:span-4) */}
          <div className="lg:col-span-4" id="sports-standings-column">
            <StandingsWidget />
          </div>

        </section>

        {/* 8. Tech and Code Section (Grid) */}
        <section className="space-y-6" id="tech-code-section">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
              <span className="w-2 h-4 bg-blue-600 rounded-sm inline-block"></span> Technology & Workflows
            </h3>
            <button 
              onClick={() => onCategorySelect('Technology')}
              className="text-xs font-black text-blue-600 hover:text-blue-800 flex items-center gap-0.5 cursor-pointer font-semibold"
            >
              <span>Explore Tech</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {techArticles.map(art => (
              <div key={art.id}>
                <NewsCard article={art} onNavigate={onNavigate} />
              </div>
            ))}
          </div>
        </section>

        {/* 9. Music / Opinion Section */}
        <section className="space-y-6" id="music-opinion-section">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
              <span className="w-2 h-4 bg-pink-500 rounded-sm inline-block"></span> Music, Food & Philosophy
            </h3>
            <button 
              onClick={() => onCategorySelect('Music')}
              className="text-xs font-black text-blue-600 hover:text-blue-800 flex items-center gap-0.5 cursor-pointer font-semibold"
            >
              <span>Show All</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {musicArticles.map(art => (
              <div key={art.id}>
                <NewsCard article={art} onNavigate={onNavigate} />
              </div>
            ))}
          </div>
        </section>

        {/* 10. Weather Widget + Top Writers section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="weather-writers-segment">
          
          {/* Weather Widget */}
          <div className="lg:col-span-4">
            <WeatherWidget />
          </div>

          {/* Top Writers Column */}
          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-6" id="top-writers-panel">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-blue-600" /> Top Writers & Creators
              </h3>
              <span className="text-xs text-slate-400 font-bold">Join our creator desk</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              {writers.map((writer) => (
                <div 
                  key={writer.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-slate-100 bg-slate-50/60 hover:border-blue-100 hover:bg-blue-50/10 transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <img src={writer.avatar} alt={writer.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <span className="text-xs font-black text-slate-900 block leading-tight">{writer.name}</span>
                      <span className="text-[10px] text-slate-400 font-bold">{writer.role} • {writer.followers}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => toggleFollowWriter(writer.id)}
                    className={`px-3 py-1.5 rounded-md text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                      writer.isFollowing 
                        ? 'bg-blue-50 text-blue-600 flex items-center gap-1' 
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    {writer.isFollowing ? (
                      <>
                        <UserCheck className="w-3 h-3" />
                        <span>Following</span>
                      </>
                    ) : (
                      'Follow'
                    )}
                  </button>
                </div>
              ))}
            </div>

            <div className="text-center pt-2">
              <button 
                onClick={() => onNavigate('about')}
                className="text-xs font-bold text-blue-600 hover:underline inline-flex items-center gap-1"
              >
                Meet our full executive team <ArrowUpRight className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

        </section>

        {/* 11. Entertainment Row Section */}
        <section className="space-y-6 pb-12" id="entertainment-section">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
              <span className="w-2 h-4 bg-purple-500 rounded-sm inline-block"></span> Entertainment & Leisure
            </h3>
            <button 
              onClick={() => onCategorySelect('Entertainment')}
              className="text-xs font-black text-blue-600 hover:text-blue-800 flex items-center gap-0.5 cursor-pointer font-semibold"
            >
              <span>Show All</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {entertainmentArticles.slice(0, 6).map(art => (
              <div key={art.id}>
                <NewsCard article={art} onNavigate={onNavigate} />
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
