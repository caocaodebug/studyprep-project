import React from 'react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { t, setCurrentPortal, setIsScholarshipModalOpen, setIsSettingsOpen } = useApp();

  return (
    <footer className="w-full theme-surface border-t border-[var(--border-cozy)] py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-[var(--border-cozy)] shadow-xs shrink-0 bg-[#1B3553]">
              <img
                src="/assets/aistudio/image_a533075e.png"
                alt="Study Master"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-khmer-heading font-bold text-base block leading-none">
                {t.brandName}
              </span>
              <span className="text-[11px] theme-text-muted leading-none mt-1 block">
                {t.brandTagline}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs theme-text-muted">
            <button
              onClick={() => {
                setCurrentPortal('dashboard');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              {t.navDashboard}
            </button>
            <button
              onClick={() => {
                setCurrentPortal('bacii');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              {t.navBacii}
            </button>
            <button
              onClick={() => {
                setCurrentPortal('flashcards');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              {t.navFlashcards}
            </button>
            <button
              onClick={() => setIsScholarshipModalOpen(true)}
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              {t.navScholarships} (2027)
            </button>
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              {t.navSettings}
            </button>
          </div>
        </div>

        <div className="pt-5 border-t border-[var(--border-cozy)] flex flex-col sm:flex-row items-center justify-between text-xs theme-text-muted gap-3">
          <p>© 2026 Study Master · Grade 12 Sanctuary</p>
          <div className="flex items-center gap-2 text-[11px]">
            <span>MoEYS Aligned</span>
            <span aria-hidden="true">·</span>
            <span>Khmer OS Siemreap & Preah Vihear</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
