
import React from 'react';
import { ViewMode } from '../types';

interface NavbarProps {
  currentView: ViewMode;
  setView: (view: ViewMode) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView(ViewMode.SURVEY)}>
            <div className="w-12 h-12 bg-[#D71921] rounded-full flex items-center justify-center text-white shadow-lg shadow-red-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <span className="text-2xl font-brand font-bold tracking-tight text-[#D71921]">CulturePulse</span>
          </div>

          <div className="flex gap-1 bg-slate-50 p-1.5 rounded-full border border-slate-100 shadow-sm">
            <button
              onClick={() => setView(ViewMode.SURVEY)}
              className={`px-6 py-2 text-sm font-semibold rounded-full transition-all ${
                currentView === ViewMode.SURVEY 
                  ? 'bg-[#D71921] text-white shadow-md' 
                  : 'text-slate-500 hover:text-[#D71921]'
              }`}
            >
              Take Survey
            </button>
            <button
              onClick={() => setView(ViewMode.DASHBOARD)}
              className={`px-6 py-2 text-sm font-semibold rounded-full transition-all ${
                currentView === ViewMode.DASHBOARD 
                  ? 'bg-[#D71921] text-white shadow-md' 
                  : 'text-slate-500 hover:text-[#D71921]'
              }`}
            >
              Management View
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
