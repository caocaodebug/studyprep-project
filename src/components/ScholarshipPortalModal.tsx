import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MathText } from './MathText';
import scholarshipHeroImg from '../assets/images/scholarship_portal_preview_1796825848371.jpg';
import {
  Lock,
  Calendar,
  Bell,
  Check,
  Globe2,
  GraduationCap,
  X,
  ArrowUpRight,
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
      examPrep: 'Top $10\\%$ High School Rank & Interview',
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
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setIsScholarshipModalOpen(false);
      }}
    >
      <div
        className="modal"
        style={{ width: 'min(660px, 100%)', padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-44 sm:h-48 w-full overflow-hidden shrink-0">
          <img
            src={scholarshipHeroImg}
            alt="Scholarship Sanctuary"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/35" />

          <button
            type="button"
            onClick={() => setIsScholarshipModalOpen(false)}
            className="btn-icon absolute top-3.5 right-3.5"
            aria-label={language === 'km' ? 'បិទ' : 'Close'}
          >
            <X className="w-4 h-4" />
          </button>

          <div className="absolute bottom-3.5 left-5 right-5 row between wrap gap-2">
            <div className="row gap-2">
              <span className="chip coral">DEMO PREVIEW</span>
              <span className="chip">
                <Lock className="w-3 h-3" />
                <span>{t.scholarshipLockedBadge}</span>
              </span>
            </div>
            <span className="tiny mono text-white/90 hidden sm:inline">
              Full Launch · January 2027
            </span>
          </div>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6 col gap-3">
          <div>
            <h2 id="waitlist-modal-title" className="text-lg sm:text-xl font-khmer-heading font-bold">
              {t.scholarshipTitle}
            </h2>
            <p className="small muted mt-1">{t.scholarshipNotice}</p>
          </div>

          <div className="compass-item" style={{ marginBottom: 0 }}>
            <div className="row gap-2">
              <span className="icon-circle shrink-0">
                <Calendar className="w-4 h-4 text-[var(--accent-text)]" />
              </span>
              <div>
                <div className="small font-bold font-khmer-heading">
                  {language === 'km' ? 'កាលបរិច្ឆេទបើកដំណើរការ៖ មករា ២០២៧' : 'Scheduled Release: January 2027'}
                </div>
                <p className="tiny muted">
                  {language === 'km'
                    ? 'បច្ចុប្បន្ន សូមផ្ដោតលើការប្រឡងបាក់ឌុបឱ្យទទួលបាននិទ្ទេស A ឬ B ជាមុនសិន!'
                    : 'Focus on securing Grade A or B in your BACII exam first!'}
                </p>
              </div>
            </div>
          </div>

          <div className="col gap-1">
            <div className="row gap-1.5 small font-semibold mb-1">
              <Globe2 className="w-4 h-4 text-[var(--accent-text)]" />
              <span>{language === 'km' ? 'កម្មវិធីដែលត្រៀមនឹងដាក់ឱ្យរៀន' : 'Upcoming Scholarship Programs'}</span>
            </div>
            {upcomingPrograms.map((p, i) => (
              <div key={i} className="compass-item" style={{ marginBottom: 4, padding: '10px 14px' }}>
                <div className="row between wrap gap-2">
                  <div className="min-w-0">
                    <div className="small font-bold font-khmer-heading">
                      <MathText text={language === 'km' ? p.nameKm : p.nameEn} />
                    </div>
                    <div className="tiny muted">
                      <MathText text={p.examPrep} />
                    </div>
                  </div>
                  <span className="chip coral shrink-0">{p.country}</span>
                </div>
              </div>
            ))}
          </div>

          {isSubscribed ? (
            <div className="col center gap-2 py-3 text-center">
              <div className="success-ring">
                <Check className="w-7 h-7 text-emerald-500" />
              </div>
              <p className="small font-semibold">
                {language === 'km'
                  ? 'សូមអរគុណ! យើងបានកត់ត្រាអ៊ីមែលរបស់អ្នកហើយ។ យើងនឹងជូនដំណឹងនៅខែមករា ឆ្នាំ២០២៧។'
                  : 'Thank you! We will notify you in January 2027.'}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="col gap-2">
              <label htmlFor="waitlist-email-input" className="small font-semibold">
                {t.notifyMe}:
              </label>
              <div className="row wrap gap-2">
                <input
                  id="waitlist-email-input"
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="student@example.com"
                  required
                  className="field flex-1 text-xs sm:text-sm"
                />
                <button type="submit" className="btn btn-accent">
                  <Bell className="w-3.5 h-3.5" />
                  <span>{language === 'km' ? 'ទទួលដំណឹង' : 'Notify Me'}</span>
                </button>
              </div>
            </form>
          )}

          <div className="row between wrap pt-3 border-t border-[var(--hairline)]">
            <button
              type="button"
              onClick={() => setIsScholarshipModalOpen(false)}
              className="btn btn-ghost btn-sm"
            >
              {language === 'km' ? 'បិទបង្អួច' : 'Close'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsScholarshipModalOpen(false);
                setCurrentPortal('scholarship');
              }}
              className="btn btn-primary btn-sm"
            >
              <GraduationCap className="w-4 h-4" />
              <span>
                {language === 'km' ? 'មើល Portal គំរូ (Demo)' : 'Explore the Demo Portal'}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
