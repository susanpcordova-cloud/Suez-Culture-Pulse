
import React, { useState } from 'react';

interface SurveyFormProps {
  onSubmit: (mood: number, feedback: string) => void;
}

const MOODS = [
  { value: 1, label: 'VERY FRUSTRATED', emoji: '😠' },
  { value: 2, label: 'A BIT UNHAPPY', emoji: '😕' },
  { value: 3, label: 'NEUTRAL', emoji: '😐' },
  { value: 4, label: 'PRETTY HAPPY', emoji: '🙂' },
  { value: 5, label: 'FEELING GREAT!', emoji: '🤩' },
];

const SurveyForm: React.FC<SurveyFormProps> = ({ onSubmit }) => {
  const [mood, setMood] = useState<number | null>(null);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mood !== null && feedback.trim()) {
      onSubmit(mood, feedback);
      setMood(null);
      setFeedback('');
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-10">
      <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200/60 p-10 border border-slate-100 relative overflow-hidden">
        {/* Decorative gold accent */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-[#C4963E]"></div>
        
        <div className="mb-10 text-center">
          <h1 className="text-5xl font-brand italic font-bold text-[#D71921] mb-4 tracking-tight leading-tight">
            How are you feeling today?
          </h1>
          <p className="text-slate-500 text-lg font-medium">Your feedback is 100% anonymous and helps us build a better workplace.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-6 text-center uppercase tracking-[0.2em]">Select your current mood</label>
            <div className="grid grid-cols-5 gap-4">
              {MOODS.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setMood(m.value)}
                  className={`flex flex-col items-center gap-3 p-5 rounded-2xl border transition-all duration-300 group ${
                    mood === m.value 
                      ? 'border-[#C4963E] bg-[#fdfaf2] ring-2 ring-[#C4963E] ring-opacity-20' 
                      : 'border-slate-50 hover:border-slate-200 bg-slate-50/50'
                  }`}
                >
                  <span className={`text-5xl transition-transform duration-500 ${mood === m.value ? 'scale-110' : 'group-hover:scale-110'}`}>
                    {m.emoji}
                  </span>
                  <span className={`text-[9px] font-black tracking-widest text-center leading-tight ${mood === m.value ? 'text-[#C4963E]' : 'text-slate-600'}`}>
                    {m.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="feedback" className="block text-sm font-bold text-slate-700 mb-3 ml-1">
              Tell us more (optional, but very helpful)
            </label>
            <textarea
              id="feedback"
              rows={5}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="What's on your mind today?"
              className="w-full rounded-2xl border-slate-200 border bg-white px-5 py-4 text-slate-900 focus:border-[#C4963E] focus:ring-4 focus:ring-[#C4963E]/5 transition-all outline-none resize-none shadow-inner"
            />
          </div>

          <button
            type="submit"
            disabled={mood === null || !feedback.trim()}
            className="w-full py-5 px-8 rounded-2xl bg-[#D71921] hover:bg-[#b0141b] text-white font-bold text-xl shadow-xl shadow-red-200 disabled:opacity-30 disabled:grayscale disabled:cursor-not-allowed transition-all active:scale-[0.97] flex items-center justify-center gap-3"
          >
            Submit Anonymous Feedback
          </button>
        </form>
      </div>

      <div className="mt-10 flex items-center justify-center gap-8 text-slate-400">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#C4963E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          SSL Secured
        </div>
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#C4963E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
          </svg>
          Completely Anonymous
        </div>
      </div>
    </div>
  );
};

export default SurveyForm;
