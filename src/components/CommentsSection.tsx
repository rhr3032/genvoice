import React, { useState } from 'react';
import { MessageSquare, Star, Reply, User, Heart, Send, Globe, Check } from 'lucide-react';
import { Comment } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface CommentsSectionProps {
  comments: Comment[];
  onAddComment: (comment: Comment, parentId?: string) => void;
}

export default function CommentsSection({ comments, onAddComment }: CommentsSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);
  const [replyToId, setReplyToId] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;

    const newComment: Comment = {
      id: `c-user-${Date.now()}`,
      author: name,
      authorImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&h=80&q=80',
      date: new Date().toISOString(),
      content: content,
      rating: replyToId ? undefined : rating
    };

    onAddComment(newComment, replyToId || undefined);
    
    // Reset state
    setContent('');
    setReplyToId(null);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 4000);
  };

  const CommentNode = ({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) => (
    <div 
      className={`p-4 sm:p-5 rounded-xl bg-white border border-slate-200 shadow-sm space-y-3.5 transition-all hover:border-blue-100 ${
        isReply ? 'ml-6 sm:ml-12 bg-slate-50/50' : ''
      }`}
      id={`comment-item-${comment.id}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <img 
            src={comment.authorImage} 
            alt={comment.author} 
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border border-slate-100"
          />
          <div>
            <span className="text-xs sm:text-sm font-black text-slate-900 block">{comment.author}</span>
            <span className="text-[10px] text-slate-400 font-semibold">
              {new Date(comment.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })}
            </span>
          </div>
        </div>

        {/* Rating Stars (only for top level reviews) */}
        {!isReply && comment.rating && (
          <div className="flex items-center space-x-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star 
                key={i} 
                className={`w-3 h-3 ${
                  i < (comment.rating || 5) 
                    ? 'text-amber-400 fill-amber-400' 
                    : 'text-slate-200'
                }`} 
              />
            ))}
          </div>
        )}
      </div>

      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
        {comment.content}
      </p>

      <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400 font-bold">
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-1.5 hover:text-blue-600 transition-colors cursor-pointer">
            <Heart className="w-3.5 h-3.5" />
            <span>Helpful</span>
          </button>
          {!isReply && (
            <button 
              onClick={() => setReplyToId(comment.id)}
              className="flex items-center space-x-1.5 hover:text-blue-600 transition-colors cursor-pointer"
            >
              <Reply className="w-3.5 h-3.5" />
              <span>Reply</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8" id="article-comments-block">
      
      {/* Comments Count Banner */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-blue-600" /> Comments ({comments.length})
        </h3>
        <span className="text-xs text-slate-400 font-semibold">Please respect our standard guidelines</span>
      </div>

      {/* Render Loop */}
      <div className="space-y-5">
        {comments.length === 0 ? (
          <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <User className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs text-slate-400 font-bold">No comments yet. Be the first to share your thoughts!</p>
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="space-y-4">
              <CommentNode comment={comment} />
              
              {/* Nested replies */}
              {comment.replies?.map((reply) => (
                <div key={reply.id}>
                  <CommentNode comment={reply} isReply />
                </div>
              ))}
            </div>
          ))
        )}
      </div>

      {/* Reply indicator */}
      {replyToId && (
        <div className="flex items-center justify-between bg-blue-50 px-4 py-2.5 rounded-md border border-blue-100 text-xs text-blue-800">
          <span className="font-semibold flex items-center gap-1.5">
            <Reply className="w-3.5 h-3.5" /> Replying to parent thread
          </span>
          <button 
            onClick={() => setReplyToId(null)}
            className="text-blue-600 hover:underline font-bold"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Write Comments form */}
      <div className="bg-slate-50/50 p-6 sm:p-8 rounded-xl border border-slate-200 space-y-6">
        <div>
          <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Write Comments</h4>
          <p className="text-xs text-slate-400 mt-1 font-semibold">Your email address will not be published. Required fields are marked *</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Star selector (if not replying) */}
          {!replyToId && (
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Rate The Usefulness Of The News</label>
              <div className="flex items-center space-x-1">
                {Array.from({ length: 5 }).map((_, i) => {
                  const starVal = i + 1;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setRating(starVal)}
                      className="p-0.5 focus:outline-none transition-transform active:scale-95 cursor-pointer"
                    >
                      <Star 
                        className={`w-5 h-5 ${
                          starVal <= rating 
                            ? 'text-amber-400 fill-amber-400' 
                            : 'text-slate-300'
                        }`} 
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. John Doe"
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. name@domain.com"
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Website (Optional)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Globe className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="e.g. mysite.com"
                  className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Comment *</label>
            <textarea
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What are your thoughts on this topic?"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <span>Send Comment</span>
              <Send className="w-3.5 h-3.5" />
            </button>

            <AnimatePresence>
              {showSuccess && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold"
                >
                  <Check className="w-4 h-4" />
                  <span>Comment recorded in page memory!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </form>
      </div>

    </div>
  );
}
