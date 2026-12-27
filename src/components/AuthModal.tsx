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
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setIsAuthModalOpen(false);
      }}
    >
      <div
        className="modal"
        style={{ maxWidth: 460 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="col gap-2">
          <div className="row between">
            <span className="eyebrow">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>{t.secureStorageBadge}</span>
            </span>
            <button
              type="button"
              onClick={() => setIsAuthModalOpen(false)}
              className="btn-icon"
              aria-label={language === 'km' ? 'បិទ' : 'Close'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="row gap-2 mt-1">
            <div className="icon-square shrink-0 bg-white border border-[var(--hairline)] p-2">
              <img
                src="https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png"
                alt="Google"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <h2 id="auth-modal-title" className="font-khmer-heading font-bold text-lg sm:text-xl">
                {t.loginTitle}
              </h2>
              <p className="small muted mt-0.5">{t.loginSubtitle}</p>
            </div>
          </div>

          <div className="col gap-1 mt-1">
            {[
              language === 'km'
                ? 'រក្សាទុកពិន្ទុប្រឡង និងលទ្ធផលប្រចាំខែជារៀងរហូត'
                : 'Permanently store BACII exam history & monthly school comparisons',
              language === 'km'
                ? 'រក្សាទុករូបមន្តផ្ទាល់ខ្លួន និងមេរៀនបន្ថែមលើ Cloud'
                : 'Cloud storage sync for personal formulas & custom Study lessons',
              language === 'km'
                ? 'ធ្វើសមកាលកម្មទំហំអក្សរ និងស្បែកទូរស័ព្ទ-កុំព្យូទ័រ'
                : 'Sync theme, typography, and study streaks across devices',
            ].map((benefit, idx) => (
              <div key={idx} className="compass-item" style={{ marginBottom: 4, padding: '10px 14px' }}>
                <div className="row gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="small">{benefit}</span>
                </div>
              </div>
            ))}
          </div>

          {authError && (
            <div className="dim-message" role="alert">
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
              <span className="small">{authError}</span>
            </div>
          )}

          <div className="row wrap mt-2">
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isSubmitting}
              className="btn btn-accent flex-1"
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
            <button
              type="button"
              onClick={() => setIsAuthModalOpen(false)}
              className="btn btn-ghost"
            >
              {language === 'km' ? 'បោះបង់' : 'Cancel'}
            </button>
          </div>

          <div className="row center gap-1.5 tiny muted pt-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Firebase Authentication & Firestore Security</span>
          </div>
        </div>
      </div>
    </div>
  );
};
