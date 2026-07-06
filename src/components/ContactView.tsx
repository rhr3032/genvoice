import React, { useState, useRef } from 'react';
import { 
  ChevronRight, Send, MapPin, Mail, Phone, UploadCloud, File, AlertCircle, 
  Check, Bold, Italic, AlignLeft, AlignCenter, AlignRight, Image, Link, Palette 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactViewProps {
  onNavigate: (view: string) => void;
}

export default function ContactView({ onNavigate }: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>('left');
  
  // File upload state
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string } | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // File drop handler
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setAttachedFile({
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAttachedFile({
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      // Reset form fields
      setName('');
      setEmail('');
      setSubject('');
      setDescription('');
      setAttachedFile(null);
      setTimeout(() => setShowSuccess(false), 5000);
    }, 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-in" id="contact-us-view">
      
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-1.5 text-xs text-slate-400 font-bold" id="contact-breadcrumb">
        <span onClick={() => onNavigate('home')} className="hover:text-blue-600 cursor-pointer transition-colors">Home</span>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-800">Contact Us</span>
      </nav>

      {/* Main Grid: Form + Side info with Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Contact Form Left Side (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-widest">Send Us A Message</h2>
            <p className="text-xs text-slate-400 mt-1 font-semibold">Submit bug reports, article feedback, or creator applications below.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" onDragEnter={handleDrag}>
            
            {/* Input row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Maria Evans"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. maria@domain.com"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Subject *</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Content Proposal"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Rich Text Editor Mockup */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Description / Message Body *</label>
              <div className="border border-slate-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                
                {/* Formatting Toolbar */}
                <div className="bg-slate-50 border-b border-slate-200 px-3.5 py-2 flex items-center flex-wrap gap-1">
                  <button
                    type="button"
                    onClick={() => setIsBold(!isBold)}
                    className={`p-1.5 rounded transition-all hover:bg-slate-200 text-slate-600 ${isBold ? 'bg-slate-200 text-blue-600' : ''}`}
                    title="Bold"
                  >
                    <Bold className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsItalic(!isItalic)}
                    className={`p-1.5 rounded transition-all hover:bg-slate-200 text-slate-600 ${isItalic ? 'bg-slate-200 text-blue-600' : ''}`}
                    title="Italic"
                  >
                    <Italic className="w-3.5 h-3.5" />
                  </button>

                  <div className="h-4 w-[1px] bg-slate-200 mx-1"></div>

                  <button
                    type="button"
                    onClick={() => setAlignment('left')}
                    className={`p-1.5 rounded transition-all hover:bg-slate-200 text-slate-600 ${alignment === 'left' ? 'bg-slate-200 text-blue-600' : ''}`}
                  >
                    <AlignLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAlignment('center')}
                    className={`p-1.5 rounded transition-all hover:bg-slate-200 text-slate-600 ${alignment === 'center' ? 'bg-slate-200 text-blue-600' : ''}`}
                  >
                    <AlignCenter className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAlignment('right')}
                    className={`p-1.5 rounded transition-all hover:bg-slate-200 text-slate-600 ${alignment === 'right' ? 'bg-slate-200 text-blue-600' : ''}`}
                  >
                    <AlignRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="h-4 w-[1px] bg-slate-200 mx-1"></div>

                  <button type="button" className="p-1.5 rounded transition-all hover:bg-slate-200 text-slate-600" title="Add Image overlay">
                    <Image className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" className="p-1.5 rounded transition-all hover:bg-slate-200 text-slate-600" title="Insert Link">
                    <Link className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" className="p-1.5 rounded transition-all hover:bg-slate-200 text-slate-600" title="Text Color">
                    <Palette className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Styled message Area */}
                <textarea
                  required
                  rows={6}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Compose your full request here..."
                  className={`w-full px-4 py-3 bg-white text-xs sm:text-sm focus:outline-none resize-none ${
                    isBold ? 'font-bold' : ''
                  } ${isItalic ? 'italic' : ''} ${
                    alignment === 'center' ? 'text-center' : alignment === 'right' ? 'text-right' : 'text-left'
                  }`}
                />
              </div>
            </div>

            {/* Drag and Drop File Upload zone */}
            <div className="space-y-1.5">
              <span className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Attachments (Optional)</span>
              
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                  dragActive 
                    ? 'border-blue-500 bg-blue-50/50' 
                    : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  className="hidden"
                />
                
                {attachedFile ? (
                  <div className="flex items-center justify-center space-x-3 text-left max-w-sm mx-auto">
                    <div className="p-2.5 bg-blue-100 text-blue-600 rounded-md">
                      <File className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-bold text-slate-800 block truncate">{attachedFile.name}</span>
                      <span className="text-[10px] text-slate-400 font-semibold">Size: {attachedFile.size} • Attached</span>
                    </div>
                    <button 
                      type="button" 
                      onClick={(e) => { e.stopPropagation(); setAttachedFile(null); }}
                      className="text-xs text-red-500 font-bold hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <UploadCloud className="w-8 h-8 text-slate-400 mx-auto" />
                    <p className="text-xs font-semibold text-slate-600">
                      Drag & Drop files here, or <span className="text-blue-600 hover:underline">browse files</span>
                    </p>
                    <p className="text-[10px] text-slate-400">PDF, PNG, JPG, or DOC (Max size: 5MB)</p>
                  </div>
                )}
              </div>
            </div>

            {/* Submit Block */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-sm disabled:bg-blue-400 disabled:cursor-not-allowed"
              >
                <span>{isSubmitting ? 'Sending Request...' : 'Send Message'}</span>
                <Send className="w-3.5 h-3.5" />
              </button>

              <AnimatePresence>
                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-emerald-600 text-xs font-bold"
                  >
                    <Check className="w-4 h-4" />
                    <span>Your proposal has been dispatched securely!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </form>
        </div>

        {/* Contact Info & Map Right Side (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Information block */}
          <div className="bg-slate-900 rounded-xl p-6 sm:p-8 text-white space-y-6 shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl pointer-events-none"></div>
            
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">Mega News Desk</span>
              <h3 className="text-lg font-black text-white mt-1">GEN VOICE Details</h3>
              <p className="text-xs text-white/60 mt-2 leading-relaxed">
                Connect with our commercial or editorial desks directly. Our teams are responsive within 24 business hours.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Main Office</span>
                  <span className="text-white/60">100 Pine Street, San Francisco, CA 94111</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Email Queries</span>
                  <span className="text-white/60">contact@genvoice.com</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Phone Line</span>
                  <span className="text-white/60">+1 (555) 300-8800</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Styled Map */}
          <div className="rounded-xl overflow-hidden h-[230px] border border-slate-200 relative shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&h=400&q=80" 
              alt="Aerial map visual" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-blue-900/10"></div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="p-2.5 bg-blue-600 text-white rounded-full shadow-md border-2 border-white animate-pulse">
                <MapPin className="w-5 h-5" />
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
