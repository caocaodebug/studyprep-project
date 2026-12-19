import React, { useState } from 'react';
import { AppProvider, MainPortal, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ThemeAtmosphere } from './components/ThemeAtmosphere';
import { PointerFX } from './components/PointerFX';
import { GameMenuIntro } from './components/GameMenuIntro';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { BaciiPortalView } from './components/BaciiPortalView';
import { ScholarshipPortalView } from './components/ScholarshipPortalView';
import { FlashcardQuizletView } from './components/FlashcardQuizletView';
import { CozyStudyRoomWidget } from './components/CozyStudyRoomWidget';
import { ScholarshipPortalModal } from './components/ScholarshipPortalModal';
import { SettingsModal } from './components/SettingsModal';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { Coffee } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { currentPortal, setCurrentPortal, language, t } = useApp();
  const [showIntroMenu, setShowIntroMenu] = useState(true);

  const handleEnterFromMenu = (targetPortal?: MainPortal) => {
    if (targetPortal) {
      setCurrentPortal(targetPortal);
    }
    setShowIntroMenu(false);
  };

  return (
    <div className="min-h-screen flex flex-col theme-canvas transition-colors relative overflow-x-clip">
      <ThemeAtmosphere />
      <PointerFX />

      {/* Main app shell with smooth blur-to-clear pop-in transition when leaving the Game Menu */}
      <div
        className={`flex-1 flex flex-col relative z-10 transition-all duration-300 ${
          showIntroMenu
            ? 'blur-[4px] scale-[0.985] opacity-75 pointer-events-none select-none'
            : 'blur-0 scale-100 opacity-100'
        }`}
      >
        <Navbar onOpenHubMenu={() => setShowIntroMenu(true)} />

        <main key={currentPortal} className="flex-1 pb-16 game-pop-in">
          {currentPortal === 'dashboard' && <DashboardView />}
          {currentPortal === 'bacii' && <BaciiPortalView />}
          {currentPortal === 'scholarship' && <ScholarshipPortalView />}
          {currentPortal === 'flashcards' && <FlashcardQuizletView />}
          {currentPortal === 'study-room' && <CozyStudyRoomWidget />}
        </main>

        <Footer />
      </div>

      <GameMenuIntro isOpen={showIntroMenu} onEnter={handleEnterFromMenu} />

      <ScholarshipPortalModal />
      <SettingsModal />
      <AuthModal />

      {!showIntroMenu && currentPortal !== 'study-room' && (
        <button
          onClick={() => setCurrentPortal('study-room')}
          className="fixed bottom-5 right-5 z-30 p-3.5 theme-surface border border-[var(--border-cozy)] theme-accent-text rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all flex items-center gap-2 group pulse-glow"
          title={t.navStudyRoom}
          aria-label={t.navStudyRoom}
        >
          <Coffee className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline text-xs font-semibold font-khmer-heading pr-1">
            {language === 'km' ? 'បន្ទប់ស្ងប់ស្ងាត់' : 'Cozy Room'}
          </span>
        </button>
      )}
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <MainAppContent />
      </AppProvider>
    </ErrorBoundary>
  );
}
