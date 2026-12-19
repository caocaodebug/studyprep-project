import React, { useEffect, useState } from 'react';
import { AppProvider, MainPortal, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ThemeAtmosphere } from './components/ThemeAtmosphere';
import { PointerFX } from './components/PointerFX';
import { BootLoadScreen } from './components/BootLoadScreen';
import { GameMenuIntro } from './components/GameMenuIntro';
import { FormulaPocketCompass } from './components/FormulaPocketCompass';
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
import { applyAtmosphereVars, getSanctuaryPrefs, playSanctuaryChime } from './utils/sanctuaryEffects';
import { Coffee, Compass } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { currentPortal, setCurrentPortal, language, t } = useApp();
  const [showBootScreen, setShowBootScreen] = useState(true);
  const [showIntroMenu, setShowIntroMenu] = useState(true);
  const [isCompassOpen, setIsCompassOpen] = useState(false);

  useEffect(() => {
    applyAtmosphereVars(getSanctuaryPrefs());
  }, []);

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

      <div
        className={`flex-1 flex flex-col relative z-10 transition-all duration-300 ${
          showBootScreen || showIntroMenu
            ? 'blur-[5px] scale-[0.985] opacity-65 pointer-events-none select-none'
            : 'blur-0 scale-100 opacity-100'
        }`}
      >
        <Navbar
          onOpenHubMenu={() => setShowIntroMenu(true)}
          onOpenCompass={() => setIsCompassOpen(true)}
        />

        <main key={currentPortal} className="flex-1 pb-16 game-pop-in">
          {currentPortal === 'dashboard' && <DashboardView />}
          {currentPortal === 'bacii' && <BaciiPortalView />}
          {currentPortal === 'scholarship' && <ScholarshipPortalView />}
          {currentPortal === 'flashcards' && <FlashcardQuizletView />}
          {currentPortal === 'study-room' && <CozyStudyRoomWidget />}
        </main>

        <Footer onOpenCompass={() => setIsCompassOpen(true)} />
      </div>

      {showBootScreen && <BootLoadScreen onComplete={() => setShowBootScreen(false)} />}

      <GameMenuIntro
        isOpen={!showBootScreen && showIntroMenu}
        onEnter={handleEnterFromMenu}
        onOpenCompass={() => setIsCompassOpen(true)}
      />

      <FormulaPocketCompass isOpen={isCompassOpen} onClose={() => setIsCompassOpen(false)} />
      <ScholarshipPortalModal />
      <SettingsModal />
      <AuthModal />

      {/* Floating Sanctuary Quick Dock (Compass + Cozy Room) */}
      {!showBootScreen && !showIntroMenu && (
        <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playSanctuaryChime('tab');
              setIsCompassOpen(true);
            }}
            className="p-3 theme-surface border border-[var(--border-cozy)] theme-accent-text rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all"
            title={language === 'km' ? 'ត្រីវិស័យរូបមន្តរហ័ស' : 'Pocket Formula Compass'}
            aria-label={language === 'km' ? 'ត្រីវិស័យរូបមន្តរហ័ស' : 'Pocket Formula Compass'}
          >
            <Compass className="w-5 h-5" />
          </button>

          {currentPortal !== 'study-room' && (
            <button
              type="button"
              onClick={() => {
                playSanctuaryChime('tab');
                setCurrentPortal('study-room');
              }}
              className="px-4 py-3 theme-surface border border-[var(--border-cozy)] theme-accent-text rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 pulse-glow"
              title={t.navStudyRoom}
              aria-label={t.navStudyRoom}
            >
              <Coffee className="w-5 h-5" />
              <span className="hidden sm:inline text-xs font-semibold font-khmer-heading">
                {language === 'km' ? 'បន្ទប់ស្ងប់ស្ងាត់' : 'Cozy Room'}
              </span>
            </button>
          )}
        </div>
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
