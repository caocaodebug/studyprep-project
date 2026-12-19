import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MathText } from './MathText';
import scholarshipHeroImg from '../assets/images/scholarship_portal_preview_1796825848371.jpg';
import {
  Lock,
  Calendar,
  Bell,
  CheckCircle,
  Globe2,
  GraduationCap,
  X,
} from 'lucide-react';

export const ScholarshipPortalModal: React.FC = () => {
  const { language, t, isScholarshipModalOpen, setIsScholarshipModalOpen, setCurrentPortal } = useApp();
  const [emailInput, setEmailInput] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  if (!isScholarshipModalOpen) return null;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setIsSubscribed(false);
      setEmailInput('');
    }, 4000);
  };

  const upcomingPrograms = [
    {
      country: 'Japan (MEXT)',
      nameKm: 'អាហារូបករណ៍រដ្ឋាភិបាលជប៉ុន MEXT',
      nameEn: 'Japanese Government (MEXT) Undergraduate',
      examPrep: 'Math, Physics/Chemistry & English Tests',
    },
    {
      country: 'China (CSC)',
      nameKm: 'អាហារូបករណ៍រដ្ឋាភិបាលចិន CSC',
      nameEn: 'Chinese Government Scholarship (CSC)',
      examPrep: 'Academic Merit & HSK Readiness',
    },
    {
      country: 'South Korea (GKS)',
      nameKm: 'អាហារូបករណ៍រដ្ឋាភិបាលកូរ៉េ GKS',
      nameEn: 'Global Korea Scholarship (GKS)',
      examPrep: 'Top 10% High School Rank & Interview',
    },
    {
      country: 'Cambodia (MoEYS)',
      nameKm: 'អាហារូបករណ៍សម្តេចតេជោ សិស្សឆ្នើមទូទាំងប្រទេស',
      nameEn: 'National Outstanding BacII Scholars Grant',
      examPrep: 'BACII Grade A & B Priority',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={() => setIsScholarshipModalOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="ledger-card w-full max-w-2xl shadow-2xl max-h-[92vh] flex flex-col game-modal-pop"
      >
        <div className="relative h-48 sm:h-52 w-full overflow-hidden shrink-0">
          <img
            src={scholarshipHeroImg}
            alt="Scholarship Sanctuary"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--ledger-header-bg)] via-black/45 to-black/60" />

          <button
            type="button"
            onClick={() => setIsScholarshipModalOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/45 hover:bg-black/65 text-white backdrop-blur-md transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="demo-chip text-[9px] font-bold px-2.5 py-1 rounded-full tracking-wider shadow-md">
                DEMO PREVIEW
              </span>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full theme-surface border theme-accent-text text-xs font-bold shadow-md">
                <Lock className="w-3.5 h-3.5" />
                <span className="font-khmer-heading">{t.scholarshipLockedBadge}</span>
              </div>
            </div>
            <div className="text-xs text-white/90 font-mono hidden sm:block">Full Launch · January 2027</div>
          </div>
        </div>

        <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
          <div>
            <h2 className="text-xl font-khmer-heading font-bold">{t.scholarshipTitle}</h2>
            <p className="text-xs sm:text-sm theme-text-muted mt-1 leading-relaxed">{t.scholarshipNotice}</p>
          </div>

          <div className="p-3.5 theme-muted border rounded-xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl theme-accent-soft theme-accent-text flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold block font-khmer-heading">
                {language === 'km' ? 'កាលបរិច្ឆេទបើកដំណើរការ៖ មករា ២០២៧' : 'Scheduled Release: January 2027'}
              </span>
              <p className="text-[11px] theme-text-muted mt-0.5">
                {language === 'km'
                  ? 'បច្ចុប្បន្ន សូមផ្ដោតលើការប្រឡងបាក់ឌុបឱ្យទទួលបាននិទ្ទេស A ឬ B ជាមុនសិន!'
                  : 'Focus on securing Grade A or B in your BACII exam first!'}
              </p>
            </div>
          </div>

          <div className="border border-[var(--border-cozy)] rounded-xl overflow-hidden">
            <div className="ledger-header py-2.5 px-4 flex items-center gap-2 text-xs font-semibold">
              <Globe2 className="w-4 h-4" />
              <span>{language === 'km' ? 'កម្មវិធីដែលត្រៀមនឹងដាក់ឱ្យរៀន' : 'Upcoming Scholarship Programs'}</span>
            </div>
            <div className="ledger-rows">
              {upcomingPrograms.map((p, i) => (
                <div key={i} className="ledger-row flex-col sm:flex-row sm:items-center items-start gap-1 text-xs">
                  <div className="min-w-0">
                    <div className="font-bold font-khmer-heading">
                      <MathText text={language === 'km' ? p.nameKm : p.nameEn} />
                    </div>
                    <div className="text-[11px] theme-text-muted">
                      <MathText text={p.examPrep} />
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold theme-accent-text shrink-0">{p.country}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            {isSubscribed ? (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-center gap-3 text-xs text-emerald-800 dark:text-emerald-200">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  {language === 'km'
                    ? 'សូមអរគុណ! យើងបានកត់ត្រាអ៊ីមែលរបស់អ្នកហើយ។ យើងនឹងជូនដំណឹងនៅខែមករា ឆ្នាំ២០២៧។'
                    : 'Thank you! We will notify you in January 2027.'}
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <label className="block text-xs font-medium">{t.notifyMe}:</label>
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="student@example.com"
                    required
                    className="flex-1 px-4 py-2 text-xs theme-muted border rounded-xl focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 theme-accent-bg text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 shrink-0"
                  >
                    <Bell className="w-3.5 h-3.5" />
                    <span>{language === 'km' ? 'ទទួលដំណឹង' : 'Notify Me'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="pt-3 border-t border-[var(--border-cozy)] flex items-center justify-between">
            <button
              type="button"
              onClick={() => setIsScholarshipModalOpen(false)}
              className="text-xs theme-text-muted hover:underline"
            >
              {language === 'km' ? 'បិទបង្អួច' : 'Close'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsScholarshipModalOpen(false);
                setCurrentPortal('scholarship');
              }}
              className="px-4 py-2 theme-accent-bg text-white text-xs font-semibold rounded-xl flex items-center gap-1.5"
            >
              <GraduationCap className="w-4 h-4" />
              <span>
                {language === 'km' ? 'មើល Portal គំរូ (Demo)' : 'Explore the Demo Portal'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
