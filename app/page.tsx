'use client';

import { useState } from 'react';
import Sidebar from '@/app/components/Sidebar';
import GoalsAttainment from '@/app/components/modules/GoalsAttainment';
import BowtieFunnel from '@/app/components/modules/BowtieFunnel';
import PaidMedia from '@/app/components/modules/PaidMedia';
import DataImport from '@/app/components/modules/DataImport';

type Module = 'goals' | 'bowtie' | 'media' | 'data';

export default function Home() {
  const [activeModule, setActiveModule] = useState<Module>('goals');

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#0D0D17' }}>
      <Sidebar activeModule={activeModule} onModuleChange={setActiveModule} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 max-w-screen-xl mx-auto">
          {activeModule === 'goals' && <GoalsAttainment />}
          {activeModule === 'bowtie' && <BowtieFunnel />}
          {activeModule === 'media' && <PaidMedia />}
          {activeModule === 'data' && <DataImport />}
        </div>
      </main>
    </div>
  );
}
