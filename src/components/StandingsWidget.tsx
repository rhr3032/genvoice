import { useState } from 'react';
import { Trophy, Calendar, Sparkles, ChevronLeft, ChevronRight, Goal, ArrowUpRight, Flame } from 'lucide-react';
import { clubStandings } from '../data';

export default function StandingsWidget() {
  const [activeTab, setActiveTab] = useState<'standings' | 'matchup'>('standings');
  const [currentDate, setCurrentDate] = useState(new Date(2026, 6, 15)); // July 15, 2026

  const daysInMonth = 31;
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Match events
  const matches = [
    { day: 12, home: 'Real Madrid', away: 'Liverpool', time: '21:00', type: 'UCL Final' },
    { day: 15, home: 'Man City', away: 'Arsenal', time: '18:30', type: 'PL Derbie' },
    { day: 18, home: 'Chelsea', away: 'Tottenham', time: '16:00', type: 'London cup' }
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col space-y-6" id="sports-hub-widget">
      
      {/* Tab Switcher */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex space-x-4">
          <button
            onClick={() => setActiveTab('standings')}
            className={`text-xs font-black uppercase tracking-wider pb-2 border-b-2 transition-all ${
              activeTab === 'standings' 
                ? 'border-blue-600 text-slate-900' 
                : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
          >
            Club Standings
          </button>
          <button
            onClick={() => setActiveTab('matchup')}
            className={`text-xs font-black uppercase tracking-wider pb-2 border-b-2 transition-all ${
              activeTab === 'matchup' 
                ? 'border-blue-600 text-slate-900' 
                : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
          >
            The Final Round
          </button>
        </div>
        <span className="text-[9px] bg-red-50 text-red-600 font-extrabold px-2.5 py-1 rounded-md flex items-center gap-1 shadow-sm">
          <Flame className="w-2.5 h-2.5 animate-bounce" /> Live
        </span>
      </div>

      {activeTab === 'standings' ? (
        /* Club Standings Table */
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-slate-400 font-bold border-b border-slate-100">
                  <th className="pb-2 w-8">#</th>
                  <th className="pb-2">Club</th>
                  <th className="pb-2 text-center">GP</th>
                  <th className="pb-2 text-center">W</th>
                  <th className="pb-2 text-center">D</th>
                  <th className="pb-2 text-center">L</th>
                  <th className="pb-2 text-center hidden sm:table-cell">GD</th>
                  <th className="pb-2 text-center text-blue-600 font-black">Pts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {clubStandings.map((team) => (
                  <tr key={team.club} className="hover:bg-slate-50/50 transition-all">
                    <td className="py-2.5 font-bold text-slate-500">{team.rank}</td>
                    <td className="py-2.5 font-semibold text-slate-900 flex items-center space-x-2">
                      <img src={team.logo} alt={team.club} className="w-4 h-4 object-contain" />
                      <span className="truncate max-w-[110px]">{team.club}</span>
                    </td>
                    <td className="py-2.5 text-center font-medium text-slate-600">{team.gp}</td>
                    <td className="py-2.5 text-center font-medium text-slate-600">{team.w}</td>
                    <td className="py-2.5 text-center font-medium text-slate-600">{team.d}</td>
                    <td className="py-2.5 text-center font-medium text-slate-600">{team.l}</td>
                    <td className="py-2.5 text-center font-medium text-slate-500 hidden sm:table-cell">
                      {team.gd > 0 ? `+${team.gd}` : team.gd}
                    </td>
                    <td className="py-2.5 text-center font-black text-blue-600">{team.pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Quick Sports Calendar */}
          <div className="border-t border-slate-100 pt-4">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-blue-600" /> July 2026 Schedule
              </span>
              <div className="flex space-x-1">
                <button className="p-1 rounded bg-slate-50 hover:bg-slate-100 text-slate-500 cursor-pointer"><ChevronLeft className="w-3 h-3" /></button>
                <button className="p-1 rounded bg-slate-50 hover:bg-slate-100 text-slate-500 cursor-pointer"><ChevronRight className="w-3 h-3" /></button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {['S','M','T','W','T','F','S'].map((day, idx) => (
                <span key={idx} className="text-[9px] font-bold text-slate-400 py-1">{day}</span>
              ))}
              {days.slice(0, 14).map((d) => {
                const hasMatch = matches.some(m => m.day === d);
                return (
                  <div
                    key={d}
                    className={`p-1 text-[10px] font-bold rounded-md flex flex-col items-center justify-center relative min-h-[26px] ${
                      hasMatch 
                        ? 'bg-blue-600 text-white shadow-sm' 
                        : 'bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span>{d}</span>
                    {hasMatch && (
                      <span className="absolute bottom-0.5 w-1 h-1 bg-amber-400 rounded-full"></span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* The Final Round Matchup Card */
        <div className="space-y-4">
          <div className="bg-slate-900 rounded-xl p-5 text-white text-center relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex items-center justify-between text-[10px] text-blue-400 font-bold uppercase tracking-widest mb-4">
              <span>Champions League</span>
              <span className="px-2 py-0.5 bg-blue-500/20 rounded-md">Finals</span>
            </div>

            <div className="grid grid-cols-7 items-center gap-2">
              <div className="col-span-3 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-2 border border-white/15">
                  <span className="text-sm font-black tracking-tight">RMA</span>
                </div>
                <span className="text-xs font-bold truncate w-full">Real Madrid</span>
              </div>

              <div className="col-span-1 flex flex-col items-center">
                <span className="text-lg font-black text-amber-400">VS</span>
                <span className="text-[9px] text-white/50 font-bold mt-1 uppercase">July 12</span>
              </div>

              <div className="col-span-3 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-2 border border-white/15">
                  <span className="text-sm font-black tracking-tight">LIV</span>
                </div>
                <span className="text-xs font-bold truncate w-full">Liverpool</span>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/80">
              <span className="font-semibold text-white/60">Kickoff: 21:00 UTC</span>
              <a href="#" className="text-blue-400 hover:underline flex items-center gap-1 font-bold">
                Ticket <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Other Upcoming Events */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Other fixtures</span>
            {matches.slice(1).map((match, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50/50">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Goal className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">{match.home} vs {match.away}</span>
                    <span className="text-[9px] text-slate-400 font-semibold">{match.type} • Day {match.day}</span>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-blue-600">{match.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
