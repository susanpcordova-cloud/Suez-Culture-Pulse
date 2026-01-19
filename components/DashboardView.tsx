
import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { SurveyEntry, ActionPlan } from '../types';
import { generateActionPlan } from '../services/geminiService';

interface DashboardViewProps {
  entries: SurveyEntry[];
  actionPlan: ActionPlan | null;
  setActionPlan: (plan: ActionPlan | null) => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ entries, actionPlan, setActionPlan }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedMood, setSelectedMood] = useState<number | null>(null);

  const stats = useMemo(() => {
    const avg = entries.reduce((acc, curr) => acc + curr.mood, 0) / entries.length;
    const distribution = [0, 0, 0, 0, 0];
    entries.forEach(e => distribution[e.mood - 1]++);
    
    return {
      average: avg.toFixed(1),
      count: entries.length,
      distribution: distribution.map((count, i) => ({
        mood: i + 1,
        count
      }))
    };
  }, [entries]);

  const filteredEntries = useMemo(() => {
    if (selectedMood === null) return entries;
    return entries.filter(e => e.mood === selectedMood);
  }, [entries, selectedMood]);

  const handleMagicButton = async () => {
    setIsGenerating(true);
    try {
      const plan = await generateActionPlan(entries);
      setActionPlan(plan);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const getBarColor = (mood: number) => {
    // Gradient from Red to Gold
    const colors = ['#D71921', '#E35C3E', '#C4963E', '#D4AF37', '#FFD700'];
    return colors[mood - 1];
  };

  const handleBarClick = (data: any) => {
    if (data && data.mood) {
      setSelectedMood(prev => prev === data.mood ? null : data.mood);
    }
  };

  const moodLabels = ['Very Frustrated', 'Unhappy', 'Neutral', 'Happy', 'Great'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Average Team Mood</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-5xl font-brand font-bold text-[#D71921]">{stats.average}</span>
            <span className="text-slate-300 font-medium">/ 5.0</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Submissions</p>
          <div className="mt-2">
            <span className="text-5xl font-brand font-bold text-slate-900">{stats.count}</span>
          </div>
        </div>
        <div className="bg-[#D71921] p-6 rounded-2xl shadow-xl shadow-red-100 flex flex-col justify-between border border-red-700">
          <p className="text-xs font-bold text-red-200 uppercase tracking-widest">Strategy AI</p>
          <button
            onClick={handleMagicButton}
            disabled={isGenerating}
            className="mt-4 flex items-center justify-center gap-2 w-full py-4 px-4 bg-[#C4963E] text-white rounded-xl font-bold hover:brightness-110 transition-all disabled:opacity-75 shadow-lg shadow-black/10"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin h-5 w-5 mr-1" viewBox="0 0 24 24">
                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 110-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                </svg>
                Management Plan
              </>
            )}
          </button>
        </div>
      </div>

      {/* Action Plan */}
      {actionPlan && (
        <div className="bg-[#fdfcfb] border-2 border-[#C4963E]/20 rounded-3xl p-10 shadow-lg animate-in slide-in-from-top-4 duration-700 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#C4963E] opacity-[0.03] rounded-full -mr-16 -mt-16"></div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-brand italic font-bold text-[#D71921] flex items-center gap-3">
              <span className="w-10 h-10 bg-[#C4963E]/10 rounded-xl flex items-center justify-center text-[#C4963E]">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </span>
              {actionPlan.title}
            </h2>
            <button onClick={() => setActionPlan(null)} className="text-slate-300 hover:text-slate-500 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {actionPlan.steps.map((step, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm relative transition-all hover:-translate-y-1 hover:shadow-md">
                <span className="absolute -top-4 left-6 px-4 py-1 bg-[#C4963E] text-white text-xs font-black rounded-full shadow-lg tracking-[0.2em]">
                  STEP {idx + 1}
                </span>
                <p className="text-slate-700 leading-relaxed font-semibold pt-2">{step}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm transition-all duration-300">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <span className="w-2 h-6 bg-[#C4963E] rounded-full"></span>
              Sentiment Analysis
            </h3>
            {selectedMood !== null && (
              <button 
                onClick={() => setSelectedMood(null)}
                className="text-[10px] font-black px-3 py-1 bg-red-50 text-[#D71921] rounded-full uppercase border border-red-100 hover:bg-red-100 transition-colors"
              >
                Clear Filter
              </button>
            )}
          </div>
          <p className="text-xs text-slate-400 mb-4 italic">Click a bar to filter feedback by mood score.</p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.distribution} margin={{top: 0, right: 0, left: -20, bottom: 0}}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                <XAxis 
                  dataKey="mood" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}}
                />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                <Tooltip 
                  cursor={{fill: '#fdfcfb'}}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: any, name: any, props: any) => [value, `Count (${moodLabels[props.payload.mood - 1]})`]}
                />
                <Bar 
                  dataKey="count" 
                  radius={[10, 10, 10, 10]} 
                  barSize={40} 
                  onClick={handleBarClick}
                  className="cursor-pointer"
                >
                  {stats.distribution.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={getBarColor(entry.mood)} 
                      fillOpacity={selectedMood === null || selectedMood === entry.mood ? 1 : 0.3}
                      stroke={selectedMood === entry.mood ? '#C4963E' : 'none'}
                      strokeWidth={2}
                      className="transition-all duration-300"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
               <span className="w-2 h-6 bg-[#D71921] rounded-full"></span>
               {selectedMood === null ? 'Recent Feedback' : `Feedback: ${moodLabels[selectedMood - 1]}`}
            </h3>
            <span className="text-[10px] font-black px-3 py-1 bg-[#fdfaf2] text-[#C4963E] rounded-full uppercase border border-[#C4963E]/20">
              {filteredEntries.length} Items
            </span>
          </div>
          <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar flex-1 max-h-[300px]">
            {filteredEntries.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full py-10 text-slate-400 italic">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-2 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                No feedback for this mood score yet.
              </div>
            ) : (
              filteredEntries.map((entry) => (
                <div key={entry.id} className="p-5 rounded-2xl border border-slate-50 bg-slate-50/30 hover:bg-white transition-all hover:shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{backgroundColor: getBarColor(entry.mood)}}></div>
                      <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase">
                        Mood Score: {entry.mood}/5
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-300 font-bold uppercase tracking-tighter">
                      {new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(entry.timestamp)}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed italic font-medium">"{entry.feedback}"</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
