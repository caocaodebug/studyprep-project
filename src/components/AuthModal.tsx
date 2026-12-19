import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, ShieldCheck, CheckCircle2, AlertCircle, Loader2, LogIn } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    language,
    t,
    isAuthModalOpen,
    setIsAuthModalOpen,
    loginWithGoogle,
    authError,
    clearAuthError,
  } = useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    clearAuthError();
    try {
      await loginWithGoogle();
    } catch {
      // Error is displayed via authError
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={() => setIsAuthModalOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="ledger-card w-full max-w-md shadow-2xl game-modal-pop"
      >
        <div className="ledger-header flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
              <img
                src="https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png"
                alt="Google"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-khmer-heading font-bold truncate">{t.loginTitle}</h2>
              <p className="text-[11px] opacity-80 truncate">{t.secureStorageBadge}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsAuthModalOpen(false)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors shrink-0"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-xs theme-text-muted leading-relaxed">{t.loginSubtitle}</p>

          <div className="border border-[var(--border-cozy)] rounded-xl ledger-rows text-xs">
            <div className="ledger-row justify-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>
                {language === 'km'
                  ? 'រក្សាទុកពិន្ទុប្រឡង និងលទ្ធផលប្រចាំខែជារៀងរហូត'
                  : 'Permanently store BACII exam history & monthly school comparisons'}
              </span>
            </div>
            <div className="ledger-row justify-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>
                {language === 'km'
                  ? 'រក្សាទុករូបមន្តផ្ទាល់ខ្លួន និងមេរៀនបន្ថែមលើ Cloud'
                  : 'Cloud storage sync for personal formulas & custom Study lessons'}
              </span>
            </div>
            <div className="ledger-row justify-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>
                {language === 'km'
                  ? 'ធ្វើសមកាលកម្មទំហំអក្សរ និងស្បែកទូរស័ព្ទ-កុំព្យូទ័រ'
                  : 'Sync theme, typography, and study streaks across devices'}
              </span>
            </div>
          </div>

          {authError && (
            <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isSubmitting}
            className="w-full py-3.5 px-5 rounded-xl theme-accent-bg text-white font-semibold text-sm shadow-md flex items-center justify-center gap-3 disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{language === 'km' ? 'កំពុងភ្ជាប់ Google...' : 'Signing in with Google...'}</span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>{t.continueWithGoogle}</span>
              </>
            )}
          </button>

          <div className="text-center text-[11px] theme-text-muted flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Firebase Authentication & Firestore Security</span>
          </div>
        </div>
      </div>
    </div>
  );
};
