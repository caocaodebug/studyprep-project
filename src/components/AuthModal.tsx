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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md theme-surface border rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6">
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-4 right-4 p-2 theme-text-muted hover:opacity-80 rounded-xl theme-muted transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl theme-muted p-3 mx-auto border flex items-center justify-center shadow-xs">
            <img
              src="https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png"
              alt="Google"
              className="w-full h-full object-contain"
            />
          </div>
          <h2 className="text-xl font-khmer-heading font-bold">{t.loginTitle}</h2>
          <p className="text-xs theme-text-muted max-w-xs mx-auto leading-relaxed">
            {t.loginSubtitle}
          </p>
        </div>

        <div className="p-4 theme-muted rounded-2xl border space-y-2.5 text-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              {language === 'km'
                ? 'រក្សាទុកពិន្ទុប្រឡង និងលទ្ធផលប្រចាំខែជារៀងរហូត'
                : 'Permanently store BACII exam history & monthly school comparisons'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              {language === 'km'
                ? 'រក្សាទុកឯកសារបណ្ណាល័យ និងមេរៀនបន្ថែមលើ Cloud'
                : 'Cloud storage sync for uploaded files & custom Study lessons'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              {language === 'km'
                ? 'ធ្វើសមកាលកម្មទំហំអក្សរ និងស្បែកទូរស័ព្ទ-កុំព្យូទ័រ'
                : 'Sync your cozy theme, font size, and Warm-up streaks across devices'}
            </span>
          </div>
        </div>

        {authError && (
          <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{authError}</span>
          </div>
        )}

        <button
          onClick={handleGoogleLogin}
          disabled={isSubmitting}
          className="w-full py-3.5 px-5 rounded-2xl theme-accent-bg text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-3 disabled:opacity-60"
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
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>{t.secureStorageBadge}</span>
        </div>
      </div>
    </div>
  );
};
