
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import QuizModule from './components/QuizModule';
import { UserLevel } from './types';
import { GraduationCap, Trophy, LayoutDashboard, Target, Layers } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('chat');
  const [level, setLevel] = useState<UserLevel>(UserLevel.BEGINNER);

  const renderContent = () => {
    switch (activeTab) {
      case 'chat':
        return <ChatInterface level={level} />;
      case 'quiz':
        return <QuizModule level={level} />;
      case 'notes':
        return (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
             <Layers className="w-16 h-16 text-indigo-200" />
             <h2 className="text-xl font-bold text-slate-700">Study Notes Hub</h2>
             <p className="text-slate-500 max-w-sm">Use the mentor chat to generate structured notes, and they will appear here in your permanent study gallery.</p>
          </div>
        );
      case 'projects':
        return (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
             <Target className="w-16 h-16 text-violet-200" />
             <h2 className="text-xl font-bold text-slate-700">Project Builder</h2>
             <p className="text-slate-500 max-w-sm">Looking for inspiration? Ask EduMentor for "project ideas" in the chat to get started with tech stacks and feature maps.</p>
          </div>
        );
      case 'career':
        return (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
             <Trophy className="w-16 h-16 text-amber-200" />
             <h2 className="text-xl font-bold text-slate-700">Career & Interview Prep</h2>
             <p className="text-slate-500 max-w-sm">Ready for the real world? Ask about "career roadmaps" or "mock interviews" in the mentor chat.</p>
          </div>
        );
      case 'settings':
        return (
          <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">Learning Settings</h2>
            <div className="space-y-4">
              <label className="block">
                <span className="text-sm font-bold text-slate-600 uppercase">Expertise Level</span>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {Object.values(UserLevel).map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setLevel(lvl)}
                      className={`py-2 rounded-lg text-sm font-medium border-2 transition-all ${
                        level === lvl 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                          : 'border-slate-100 text-slate-500 hover:border-slate-200'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </label>
              <p className="text-xs text-slate-400">Your Expertise Level adjusts how EduMentor AI explains concepts and the difficulty of generated quizzes.</p>
            </div>
          </div>
        );
      default:
        return <ChatInterface level={level} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 p-8 min-h-screen">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1).replace('-', ' ')}
            </h1>
            <p className="text-slate-500 font-medium">Empowering your learning journey with AI</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              <span className="text-sm font-semibold text-slate-600">{level}</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-200">
              S
            </div>
          </div>
        </header>

        <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {renderContent()}
        </section>
      </main>
    </div>
  );
};

export default App;
