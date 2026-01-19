
import React, { useState, useMemo } from 'react';
import { ViewMode, SurveyEntry, ActionPlan } from './types';
import SurveyForm from './components/SurveyForm';
import DashboardView from './components/DashboardView';
import Navbar from './components/Navbar';

// Initial Mock Data
const INITIAL_DATA: SurveyEntry[] = [
  { id: '1', mood: 4, feedback: 'I really love the new flexible hours! It helps me balance my personal life.', timestamp: new Date(Date.now() - 86400000) },
  { id: '2', mood: 2, feedback: 'The cafeteria options are getting repetitive and unhealthy.', timestamp: new Date(Date.now() - 172800000) },
  { id: '3', mood: 5, feedback: 'Project Orion launch was a huge success. Feeling very accomplished!', timestamp: new Date(Date.now() - 43200000) },
  { id: '4', mood: 3, feedback: 'Meetings are taking up too much of my deep work time.', timestamp: new Date(Date.now() - 3600000) },
  { id: '5', mood: 1, feedback: 'Lack of clear documentation for the new API is very frustrating.', timestamp: new Date(Date.now() - 7200000) },
];

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>(ViewMode.SURVEY);
  const [entries, setEntries] = useState<SurveyEntry[]>(INITIAL_DATA);
  const [actionPlan, setActionPlan] = useState<ActionPlan | null>(null);

  const handleSubmitSurvey = (mood: number, feedback: string) => {
    const newEntry: SurveyEntry = {
      id: Math.random().toString(36).substring(7),
      mood,
      feedback,
      timestamp: new Date()
    };
    setEntries(prev => [newEntry, ...prev]);
    setView(ViewMode.DASHBOARD);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar currentView={view} setView={setView} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === ViewMode.SURVEY ? (
          <SurveyForm onSubmit={handleSubmitSurvey} />
        ) : (
          <DashboardView 
            entries={entries} 
            actionPlan={actionPlan} 
            setActionPlan={setActionPlan} 
          />
        )}
      </main>

      <footer className="mt-auto py-6 border-t border-slate-200 text-center text-slate-400 text-sm">
        <p>&copy; {new Date().getFullYear()} CulturePulse. Completely Anonymous. Pure Insights.</p>
      </footer>
    </div>
  );
};

export default App;
