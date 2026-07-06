import { useState } from 'react';
import { ChevronRight, Play, Users, MapPin, Mail, Phone, Info, Globe, Sparkles, X } from 'lucide-react';
import { teamMembers } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface AboutViewProps {
  onNavigate: (view: string) => void;
}

export default function AboutView({ onNavigate }: AboutViewProps) {
  const [showVideoModal, setShowVideoModal] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-in" id="about-us-view">
      
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-1.5 text-xs text-slate-400 font-bold" id="about-breadcrumb">
        <span onClick={() => onNavigate('home')} className="hover:text-blue-600 cursor-pointer transition-colors">Home</span>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-800">About Us</span>
      </nav>

      {/* Main Intro Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id="about-intro-hero">
        <div className="lg:col-span-6 space-y-5">
          <span className="text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-md inline-block shadow-sm">
            Our Mission Statement
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950 leading-tight">
            We pay attention to your needs and deliver the highest standard journalism.
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold">
            GEN VOICE is an independent platform focused on digital acceleration, world journalism, and beautiful user experience designs. We empower authors to report stories that matter, with interactive visuals and real-time standings datasets.
          </p>
          <div className="flex items-center space-x-4 pt-2">
            <button 
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-sm"
            >
              Get In Touch
            </button>
          </div>
        </div>

        {/* Video mockup card */}
        <div className="lg:col-span-6">
          <div 
            onClick={() => setShowVideoModal(true)}
            className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 shadow-sm border border-slate-200 cursor-pointer group"
          >
            <img 
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&h=450&q=80" 
              alt="Creative office environment" 
              className="w-full h-full object-cover opacity-80 group-hover:scale-102 transition-transform duration-500"
            />
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white text-blue-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Play className="w-6 h-6 fill-blue-600 ml-1" />
              </div>
            </div>

            <div className="absolute bottom-6 left-6 text-white text-left">
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">Play Reel</span>
              <h4 className="text-sm font-bold text-white mt-1">GEN VOICE Creator workspace virtual tour</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Map & Information Segment */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-50 p-6 sm:p-10 rounded-xl border border-slate-200" id="about-map-info">
        
        {/* Interactive map placeholder */}
        <div className="lg:col-span-7 rounded-lg overflow-hidden min-h-[300px] border border-slate-200 relative shadow-sm">
          {/* Mock Map graphics using highly stylized Unsplash aerial view with interactive overlays */}
          <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&h=450&q=80" 
            alt="Stylized map satellite landscape" 
            className="w-full h-full object-cover saturate-[0.8]"
          />
          <div className="absolute inset-0 bg-blue-900/10 backdrop-blur-[0.5px]"></div>
          
          {/* Map Pin marker */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="p-3 bg-blue-600 text-white rounded-full shadow-md border-2 border-white animate-bounce">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="mt-2 bg-slate-900/90 text-white text-[10px] font-bold px-3 py-1 rounded-md shadow border border-white/10 uppercase tracking-wider">
              GEN VOICE HQ
            </div>
          </div>
          
          <div className="absolute bottom-4 left-4 bg-white/95 px-3 py-1.5 rounded-md shadow text-[10px] font-bold text-slate-700 uppercase tracking-wider">
            Satellite Active
          </div>
        </div>

        {/* Contact info Segment */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">Headquarters</span>
            <h3 className="text-xl font-black text-slate-900 mt-1">GEN VOICE Information</h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed font-semibold">
              Our active desk is hosted right in the silicon heart of San Francisco. Drop by for developer meetups or community reporting hours.
            </p>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="flex items-center space-x-3.5 p-3 rounded-lg bg-white border border-slate-200">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-md"><MapPin className="w-4 h-4" /></div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Office Address</span>
                <span className="font-bold text-slate-750">100 Pine Street, San Francisco, CA 94111</span>
              </div>
            </div>

            <div className="flex items-center space-x-3.5 p-3 rounded-lg bg-white border border-slate-200">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-md"><Mail className="w-4 h-4" /></div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Direct Inbox</span>
                <span className="font-bold text-slate-750">editorial@genvoice.com</span>
              </div>
            </div>

            <div className="flex items-center space-x-3.5 p-3 rounded-lg bg-white border border-slate-200">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-md"><Phone className="w-4 h-4" /></div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Direct Desk hotline</span>
                <span className="font-bold text-slate-750">+1 (555) 300-8800</span>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Mega News Team Segment */}
      <section className="space-y-6" id="about-team-roster">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
            <span className="w-2 h-4 bg-blue-600 rounded-sm inline-block"></span> Mega News Executive Team
          </h3>
          <span className="text-[10px] bg-blue-50 text-blue-600 font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
            6 Board Members
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {teamMembers.map((member, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:border-blue-100 hover:shadow-md transition-all text-center group space-y-3"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden mx-auto border-2 border-slate-100 group-hover:border-blue-500 transition-all relative">
                <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="text-xs font-black text-slate-900 block truncate leading-tight group-hover:text-blue-600 transition-colors">
                  {member.name}
                </span>
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md inline-block mt-1 uppercase tracking-wider shadow-sm">
                  {member.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {showVideoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-black rounded-xl overflow-hidden max-w-3xl w-full shadow-2xl relative"
            >
              <button 
                onClick={() => setShowVideoModal(false)}
                className="absolute top-4 right-4 z-10 p-2 rounded-md bg-white/10 text-white hover:bg-white/20 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="aspect-video bg-black">
                <iframe 
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                  title="GEN VOICE Reel"
                  className="w-full h-full"
                  allowFullScreen
                ></iframe>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
