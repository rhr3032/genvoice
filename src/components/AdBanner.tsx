import { ShieldCheck, ArrowRight } from 'lucide-react';

export default function AdBanner() {
  return (
    <div className="w-full py-2 flex justify-center" id="advertisement-wrapper">
      <div className="w-full max-w-[750px] min-h-[100px] bg-slate-900 rounded-xl overflow-hidden relative flex flex-col sm:flex-row items-center justify-between px-6 sm:px-8 py-4 sm:py-0 border border-slate-800 shadow-sm">
        
        {/* Absolute Background Ornaments */}
        <div className="absolute top-0 right-0 w-32 h-full bg-blue-600/10 rounded-l-full blur-xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-10 w-20 h-20 bg-indigo-500/5 rounded-full blur-lg pointer-events-none"></div>
        
        {/* Left Segment */}
        <div className="flex items-center space-x-3.5 z-10 text-center sm:text-left mb-2.5 sm:mb-0">
          <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start space-x-1.5">
              <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">Ad</span>
              <span className="text-xs font-bold text-blue-400 tracking-wide uppercase">Upgrade to GenVoice Premium</span>
            </div>
            <h4 className="text-sm font-semibold text-white mt-0.5">Ad-Free Browsing & Smart Summaries</h4>
          </div>
        </div>

        {/* Right Action */}
        <div className="z-10">
          <button className="flex items-center space-x-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-bold transition-all shadow-md shadow-blue-900/30 cursor-pointer">
            <span>Learn More</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
