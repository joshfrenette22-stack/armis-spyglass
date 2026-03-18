'use client';

import { useState, useEffect } from 'react';
import { Module } from '@/app/types';
import { useTokens } from '@/app/context/useTokens';
import Sidebar from '@/app/components/Sidebar';
import TopBar from '@/app/components/TopBar';
import Chatbot from '@/app/components/Chatbot';
import Dashboard from '@/app/components/modules/Dashboard';
import GoalsAttainment from '@/app/components/modules/GoalsAttainment';
import BowtieFunnel from '@/app/components/modules/BowtieFunnel';
import CrossSell from '@/app/components/modules/CrossSell';
import Attribution from '@/app/components/modules/Attribution';
import RecommendedActions from '@/app/components/modules/RecommendedActions';
import PaidMedia from '@/app/components/modules/PaidMedia';
import DataFlow from '@/app/components/modules/DataFlow';
import ReportBuilder from '@/app/components/modules/ReportBuilder';
import AccountView from '@/app/components/modules/AccountView';
import AccountsList from '@/app/components/modules/AccountsList';
import WelcomeScreen from '@/app/components/WelcomeScreen';

export default function Home() {
  const [activeModule, setActiveModule] = useState<Module>('dashboard');
  const [selectedAccountId, setSelectedAccountId] = useState<string>('lockheed');
  const [chatOpen, setChatOpen] = useState(false);
  const [sidebarMobileOpen, setSidebarMobileOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [hasTheme, setHasTheme] = useState(false);
  const tk = useTokens();

  useEffect(() => {
    const savedTheme = localStorage.getItem('armis-theme');
    const visited = sessionStorage.getItem('armis-visited');
    setHasTheme(!!savedTheme);
    // Only show welcome animation on desktop/laptop (≥ 769px)
    const isDesktop = window.innerWidth >= 769;
    if (!visited && isDesktop) {
      setShowWelcome(true);
    } else if (!visited) {
      // Mobile: skip animation, just mark visited
      sessionStorage.setItem('armis-visited', '1');
    }
  }, []);

  return (
    <>
      {showWelcome && (
        <WelcomeScreen
          onComplete={() => {
            setShowWelcome(false);
            sessionStorage.setItem('armis-visited', '1');
          }}
          hasTheme={hasTheme}
        />
      )}
      <div
        className="flex h-screen overflow-hidden"
        style={{ background: tk.isLight ? '#F5F5FA' : '#09090F', transition: 'background 0.25s ease' }}
      >
        <Sidebar
          activeModule={activeModule}
          onModuleChange={setActiveModule}
          onOpenChat={() => setChatOpen(true)}
          mobileOpen={sidebarMobileOpen}
          onMobileClose={() => setSidebarMobileOpen(false)}
        />

        {/* Main column: TopBar + scrollable content */}
        <div className="main-content-mobile" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <TopBar activeModule={activeModule} onOpenSidebar={() => setSidebarMobileOpen(true)} />

          <main style={{ flex: 1, overflowY: 'auto' }}>
            <div className="content-padding" style={{ padding: '28px 32px', maxWidth: 1280, margin: '0 auto' }}>
              {activeModule === 'dashboard'   && <Dashboard onNavigate={setActiveModule} />}
              {activeModule === 'goals'       && <GoalsAttainment />}
              {activeModule === 'bowtie'      && <BowtieFunnel />}
              {activeModule === 'crosssell'   && <CrossSell />}
              {activeModule === 'attribution' && <Attribution />}
              {activeModule === 'recommended' && <RecommendedActions />}
              {activeModule === 'media'       && <PaidMedia />}
              {activeModule === 'data'        && <DataFlow />}
              {activeModule === 'report'      && <ReportBuilder />}
              {activeModule === 'accounts'    && (
                <AccountsList
                  onSelectAccount={(id) => { setSelectedAccountId(id); setActiveModule('account'); }}
                />
              )}
              {activeModule === 'account'     && (
                <AccountView
                  accountId={selectedAccountId}
                  onBack={() => setActiveModule('accounts')}
                />
              )}
            </div>
          </main>
        </div>

        <Chatbot open={chatOpen} onOpenChange={setChatOpen} />
      </div>
    </>
  );
}
