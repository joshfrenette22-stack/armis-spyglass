'use client';

import { useState, useEffect } from 'react';
import { Module } from '@/app/types';
import { useTheme } from '@/app/context/ThemeContext';
import Sidebar from '@/app/components/Sidebar';
import Chatbot from '@/app/components/Chatbot';
import Dashboard from '@/app/components/modules/Dashboard';
import GoalsAttainment from '@/app/components/modules/GoalsAttainment';
import BowtieFunnel from '@/app/components/modules/BowtieFunnel';
import CrossSell from '@/app/components/modules/CrossSell';
import Attribution from '@/app/components/modules/Attribution';
import RecommendedActions from '@/app/components/modules/RecommendedActions';
import PaidMedia from '@/app/components/modules/PaidMedia';
import DataFlow from '@/app/components/modules/DataFlow';
import WelcomeScreen from '@/app/components/WelcomeScreen';

export default function Home() {
  const [activeModule, setActiveModule] = useState<Module>('dashboard');
  const [chatOpen, setChatOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [hasTheme, setHasTheme] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const saved = localStorage.getItem('armis-theme');
    setHasTheme(!!saved);
  }, []);

  const pageBackground = theme === 'light' ? '#F4F4FA' : '#0D0D17';

  return (
    <>
      {showWelcome && (
        <WelcomeScreen
          onComplete={() => setShowWelcome(false)}
          hasTheme={hasTheme}
        />
      )}
      <div
        className="flex h-screen overflow-hidden"
        style={{ background: pageBackground, transition: 'background 0.3s ease' }}
      >
        <Sidebar activeModule={activeModule} onModuleChange={setActiveModule} onOpenChat={() => setChatOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          <div className="p-8 max-w-screen-xl mx-auto">
            {activeModule === 'dashboard' && <Dashboard onNavigate={setActiveModule} />}
            {activeModule === 'goals' && <GoalsAttainment />}
            {activeModule === 'bowtie' && <BowtieFunnel />}
            {activeModule === 'crosssell' && <CrossSell />}
            {activeModule === 'attribution' && <Attribution />}
            {activeModule === 'recommended' && <RecommendedActions />}
            {activeModule === 'media' && <PaidMedia />}
            {activeModule === 'data' && <DataFlow />}
          </div>
        </main>
        <Chatbot open={chatOpen} onOpenChange={setChatOpen} />
      </div>
    </>
  );
}
