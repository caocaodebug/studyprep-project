import React, { useEffect, useState } from 'react';
import { AppProvider, MainPortal, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ThemeAtmosphere } from './components/ThemeAtmosphere';
import { PointerFX } from './components/PointerFX';
import { BootLoadScreen } from './components/BootLoadScreen';
import { GameMenuIntro } from './components/GameMenuIntro';
import { FormulaPocketCompass } from './components/FormulaPocketCompass';
import { Navbar } from './components/Navbar';
import { BottomNavDock } from './components/BottomNavDock';
import { DashboardView } from './components/DashboardView';
import { BaciiPortalView } from './components/BaciiPortalView';
import { ScholarshipPortalView } from './components/ScholarshipPortalView';
import { CozyStudyRoomWidget } from './components/CozyStudyRoomWidget';
import { ScholarshipPortalModal } from './components/ScholarshipPortalModal';
import { SettingsModal } from './components/SettingsModal';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { applyAtmosphereVars, getSanctuaryPrefs } from './utils/sanctuaryEffects';

const MainAppContent: React.FC = () => {
  const { currentPortal, setCurrentPortal } = useApp();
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

        <main key={currentPortal} className="app-shell flex-1 game-pop-in">
          {currentPortal === 'dashboard' && <DashboardView />}
          {currentPortal === 'bacii' && <BaciiPortalView />}
          {currentPortal === 'scholarship' && <ScholarshipPortalView />}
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

      {!showBootScreen && !showIntroMenu && <BottomNavDock />}

      <FormulaPocketCompass isOpen={isCompassOpen} onClose={() => setIsCompassOpen(false)} />
      <ScholarshipPortalModal />
      <SettingsModal />
      <AuthModal />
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
