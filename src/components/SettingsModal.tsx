import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { CozyTheme, FontSizePreference } from '../types';
import { MathText, toPlainText } from './MathText';
import {
  getSanctuaryPrefs,
  saveSanctuaryPrefs,
  playSanctuaryChime,
} from '../utils/sanctuaryEffects';
import {
  X,
  Save,
  ShieldCheck,
  Type as TypeIcon,
  Sun,
  Moon,
  Wind,
  CloudFog,
  Volume2,
  User as UserIcon,
  Sparkles,
} from 'lucide-react';

export const SettingsModal: React.FC = () => {
  const {
    language,
    t,
    user,
    updateProfile,
    logout,
    isSettingsOpen,
    setIsSettingsOpen,
    setIsAuthModalOpen,
  } = useApp();

  const [name, setName] = useState(user.name);
  const [school, setSchool] = useState(user.school);
  const [stream, setStream] = useState(user.stream);
  const [targetGrade, setTargetGrade] = useState(user.targetGrade);
  const [goalMinutes, setGoalMinutes] = useState(user.studyGoalMinutes);
  const [theme, setThemeState] = useState<CozyTheme>(user.theme);
  const [fontSize, setFontSizeState] = useState<FontSizePreference>(user.fontSize);
  const [avatar, setAvatar] = useState(user.avatar);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [mistOpacity, setMistOpacity] = useState(() => getSanctuaryPrefs().mistOpacity);
  const [windSpeed, setWindSpeed] = useState(() => getSanctuaryPrefs().windSpeed);
  const [chimesEnabled, setChimesEnabled] = useState(() => getSanctuaryPrefs().chimesEnabled);
  const [motion, setMotion] = useState<'full' | 'reduced'>(() => getSanctuaryPrefs().motion || 'full');
  const [glassBlur, setGlassBlur] = useState<boolean>(() => getSanctuaryPrefs().glassBlur !== false);

  useEffect(() => {
    setName(user.name);
    setSchool(user.school);
    setStream(user.stream);
    setTargetGrade(user.targetGrade);
    setGoalMinutes(user.studyGoalMinutes);
    setThemeState(user.theme);
    setFontSizeState(user.fontSize);
    setAvatar(user.avatar);
    const prefs = getSanctuaryPrefs();
    setMistOpacity(prefs.mistOpacity);
    setWindSpeed(prefs.windSpeed);
    setChimesEnabled(prefs.chimesEnabled);
    setMotion(prefs.motion || 'full');
    setGlassBlur(prefs.glassBlur !== false);
  }, [user, isSettingsOpen]);

  if (!isSettingsOpen) return null;

  const avatarsList = [
    'https://api.dicebear.com/7.x/bottts/svg?seed=bacii12&backgroundColor=ffdfbf',
    'https://api.dicebear.com/7.x/bottts/svg?seed=sophorn&backgroundColor=c0aede',
    'https://api.dicebear.com/7.x/bottts/svg?seed=bopha&backgroundColor=b6e3f4',
    'https://api.dicebear.com/7.x/bottts/svg?seed=piseth&backgroundColor=d1d4f9',
    'https://api.dicebear.com/7.x/bottts/svg?seed=kalyan&backgroundColor=ffd5dc',
  ];

  const themeOptions: {
    id: CozyTheme;
    mode: 'bright' | 'dark';
    nameKm: string;
    nameEn: string;
    dotGradient: string;
  }[] = [
    {
      id: 'aurora-dawn',
      mode: 'bright',
      nameKm: 'អរ៉ូរ៉ាព្រឹកព្រលឹម',
      nameEn: 'Aurora Dawn',
      dotGradient: 'linear-gradient(135deg,#9CC4FF,#F3A0BE)',
    },
    {
      id: 'blossom-dusk',
      mode: 'bright',
      nameKm: 'ផ្កាថ្ងៃលិច',
      nameEn: 'Blossom Dusk',
      dotGradient: 'linear-gradient(135deg,#F3A0BE,#F5C451)',
    },
    {
      id: 'midnight-nebula',
      mode: 'dark',
      nameKm: 'រាត្រីអរ៉ូរ៉ា',
      nameEn: 'Midnight Nebula',
      dotGradient: 'linear-gradient(135deg,#2B2350,#F2704A)',
    },
    {
      id: 'emerald-tide',
      mode: 'dark',
      nameKm: 'ទឹកបៃតងភ្លឺខែ',
      nameEn: 'Emerald Tide',
      dotGradient: 'linear-gradient(135deg,#0E3B31,#8FE0C4)',
    },
  ];

  const fontSizeOptions: { id: FontSizePreference; labelKm: string; labelEn: string }[] = [
    { id: 'small', labelKm: 'តូច', labelEn: 'Small' },
    { id: 'normal', labelKm: 'ល្មម', labelEn: 'Normal' },
    { id: 'large', labelKm: 'ធំ', labelEn: 'Large' },
    { id: 'xlarge', labelKm: 'ធំបំផុត', labelEn: 'Extra Large' },
  ];

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    playSanctuaryChime('complete');
    await updateProfile({
      name: name.trim() || user.name,
      school: school.trim() || user.school,
      stream,
      targetGrade,
      studyGoalMinutes: goalMinutes,
      theme,
      fontSize,
      avatar,
    });
    saveSanctuaryPrefs({ mistOpacity, windSpeed, chimesEnabled, motion, glassBlur });
    setToastMessage(t.savedToast);
    setTimeout(() => {
      setToastMessage(null);
      setIsSettingsOpen(false);
    }, 800);
  };

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setIsSettingsOpen(false);
      }}
    >
      <div
        className="modal"
        style={{ width: 'min(760px, 100%)', maxHeight: '90dvh' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="row between" style={{ marginBottom: 16 }}>
          <div>
            <span className="eyebrow mb-1">
              <Sparkles className="w-3 h-3" />
              <span>{language === 'km' ? 'បរិយាកាស & គណនី' : 'Atmosphere & Settings'}</span>
            </span>
            <h2 id="settings-title" className="section-title font-khmer-heading mt-1">
              {t.settingsTitle}
            </h2>
          </div>
          <button
            type="button"
            className="btn-icon"
            onClick={() => setIsSettingsOpen(false)}
            aria-label={language === 'km' ? 'បិទ' : 'Close'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="col gap-3">
          <div className="settings-grid">
            {/* Appearance & Theme */}
            <section className="settings-block">
              <div className="row gap-2">
                <TypeIcon className="w-4 h-4 text-[var(--accent-text)]" />
                <span className="card-title font-khmer-heading">
                  {language === 'km' ? 'ទំហំអក្សរអាន' : 'Font size'}
                </span>
              </div>

              <div className="seg" role="group" aria-label={toPlainText(language === 'km' ? 'ទំហំអក្សរ' : 'Font size')}>
                {fontSizeOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={fontSize === opt.id ? 'active' : ''}
                    onClick={() => {
                      playSanctuaryChime('tick');
                      setFontSizeState(opt.id);
                      void updateProfile({ fontSize: opt.id });
                    }}
                  >
                    {language === 'km' ? opt.labelKm : opt.labelEn}
                  </button>
                ))}
              </div>

              <div className="card-title font-khmer-heading" style={{ marginTop: 8 }}>
                {language === 'km' ? 'ស្បែកបរិយាកាស' : 'Theme'}
              </div>
              <div className="theme-swatches">
                {themeOptions.map((th) => {
                  const isSelected = theme === th.id;
                  return (
                    <button
                      type="button"
                      key={th.id}
                      onClick={() => {
                        playSanctuaryChime('tab');
                        setThemeState(th.id);
                        void updateProfile({ theme: th.id });
                      }}
                      className={`swatch ${isSelected ? 'active' : ''}`}
                      aria-pressed={isSelected}
                    >
                      <i style={{ background: th.dotGradient }} />
                      <span className="truncate flex-1 text-left">
                        {language === 'km' ? th.nameKm : th.nameEn}
                      </span>
                      {th.mode === 'bright' ? (
                        <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      ) : (
                        <Moon className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Mist, Wind, Chimes, Motion & Glass */}
            <section className="settings-block">
              <div className="gauge-wrap" style={{ marginBottom: 4 }}>
                <label htmlFor="mist-range" className="row between">
                  <span className="row gap-1.5">
                    <CloudFog className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                    <span>{language === 'km' ? 'កម្រិតអ័ព្ទផ្ទៃក្រោយ' : 'Horizon mist opacity'}</span>
                  </span>
                  <span className="mono font-bold text-[var(--accent-text)]">
                    <MathText text={`$${Math.round(mistOpacity * 100)}\\%$`} />
                  </span>
                </label>
                <input
                  id="mist-range"
                  type="range"
                  min="0.25"
                  max="1"
                  step="0.05"
                  value={mistOpacity}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    setMistOpacity(val);
                    saveSanctuaryPrefs({ mistOpacity: val });
                  }}
                />
              </div>

              <div className="gauge-wrap" style={{ marginBottom: 4 }}>
                <label htmlFor="wind-range" className="row between">
                  <span className="row gap-1.5">
                    <Wind className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                    <span>{language === 'km' ? 'ល្បឿនខ្យល់បក់រសាត់' : 'Wind drift speed'}</span>
                  </span>
                  <span className="mono font-bold text-[var(--accent-text)]">
                    <MathText text={`$${windSpeed.toFixed(1)}\\times$`} />
                  </span>
                </label>
                <input
                  id="wind-range"
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={windSpeed}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    setWindSpeed(val);
                    saveSanctuaryPrefs({ windSpeed: val });
                  }}
                />
              </div>

              <div className="row between wrap gap-2">
                <span className="small semibold row gap-1.5">
                  <Volume2 className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                  <span>{language === 'km' ? 'សំឡេងរោទ៍ស្រាល' : 'Chimes'}</span>
                </span>
                <div className="seg">
                  <button
                    type="button"
                    className={chimesEnabled ? 'active' : ''}
                    onClick={() => {
                      setChimesEnabled(true);
                      saveSanctuaryPrefs({ chimesEnabled: true });
                      playSanctuaryChime('tick');
                    }}
                  >
                    {language === 'km' ? 'បើក' : 'On'}
                  </button>
                  <button
                    type="button"
                    className={!chimesEnabled ? 'active' : ''}
                    onClick={() => {
                      setChimesEnabled(false);
                      saveSanctuaryPrefs({ chimesEnabled: false });
                    }}
                  >
                    {language === 'km' ? 'បិទ' : 'Muted'}
                  </button>
                </div>
              </div>

              <div className="row between wrap gap-2">
                <span className="small semibold">
                  {language === 'km' ? 'ចលនាផ្ទៃអេក្រង់' : 'Motion'}
                </span>
                <div className="seg">
                  <button
                    type="button"
                    className={motion === 'full' ? 'active' : ''}
                    onClick={() => {
                      setMotion('full');
                      saveSanctuaryPrefs({ motion: 'full' });
                    }}
                  >
                    {language === 'km' ? 'ពេញលេញ' : 'Full'}
                  </button>
                  <button
                    type="button"
                    className={motion === 'reduced' ? 'active' : ''}
                    onClick={() => {
                      setMotion('reduced');
                      saveSanctuaryPrefs({ motion: 'reduced' });
                    }}
                  >
                    {language === 'km' ? 'បន្ថយ' : 'Reduced'}
                  </button>
                </div>
              </div>

              <div className="row between">
                <span className="small semibold">
                  {language === 'km' ? 'បែបផែនកញ្ចក់ស្រអាប់' : 'Glass blur effects'}
                </span>
                <button
                  type="button"
                  aria-pressed={glassBlur}
                  onClick={() => {
                    const next = !glassBlur;
                    setGlassBlur(next);
                    saveSanctuaryPrefs({ glassBlur: next });
                  }}
                  className={`chip ${glassBlur ? 'active' : ''}`}
                >
                  {glassBlur ? (language === 'km' ? 'បើក' : 'On') : (language === 'km' ? 'បិទ' : 'Off')}
                </button>
              </div>
            </section>

            {/* Student Profile */}
            <section className="settings-block">
              <div className="row between">
                <span className="card-title font-khmer-heading">
                  {language === 'km' ? 'ព័ត៌មានសិស្ស' : 'Student profile'}
                </span>
                <span className="chip coral text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{user.isLoggedIn ? 'Firestore Synced' : 'Local Preview'}</span>
                </span>
              </div>

              <label className="small semibold">
                <span>{t.studentName}</span>
                <input
                  type="text"
                  className="field text-xs sm:text-sm"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>

              <label className="small semibold">
                <span>{t.schoolName}</span>
                <input
                  type="text"
                  className="field text-xs sm:text-sm"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  required
                />
              </label>

              <div className="grid grid-cols-2 gap-2">
                <label className="small semibold">
                  <span>{t.streamLabel}</span>
                  <select
                    value={stream}
                    onChange={(e) => setStream(e.target.value as 'science' | 'social')}
                    className="field select text-xs"
                  >
                    <option value="science">{toPlainText(t.scienceStream)}</option>
                    <option value="social">{toPlainText(t.socialStream)}</option>
                  </select>
                </label>

                <label className="small semibold">
                  <span>{t.targetGrade}</span>
                  <select
                    value={targetGrade}
                    onChange={(e) => setTargetGrade(e.target.value as 'A' | 'B' | 'C')}
                    className="field select text-xs"
                  >
                    <option value="A">និទ្ទេស A (Grade A)</option>
                    <option value="B">និទ្ទេស B (Grade B)</option>
                    <option value="C">និទ្ទេស C (Grade C)</option>
                  </select>
                </label>
              </div>
            </section>

            {/* Avatar, Daily Goal & Account Sync */}
            <section className="settings-block">
              <div className="gauge-wrap" style={{ marginBottom: 4 }}>
                <label htmlFor="goal-range" className="row between">
                  <span>{t.dailyGoalSetting}</span>
                  <span className="mono font-bold text-[var(--accent-text)]">
                    <MathText text={`$${goalMinutes}$ ${t.minutes}`} />
                  </span>
                </label>
                <input
                  id="goal-range"
                  type="range"
                  min="15"
                  max="240"
                  step="15"
                  value={goalMinutes}
                  onChange={(e) => setGoalMinutes(parseInt(e.target.value, 10))}
                />
              </div>

              <div>
                <div className="small semibold mb-2">
                  {language === 'km' ? 'រូបតំណាងសិស្ស' : 'Student avatar'}
                </div>
                <div className="avatar-pick">
                  {avatarsList.map((av, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => {
                        playSanctuaryChime('tick');
                        setAvatar(av);
                      }}
                      className={`avatar-choice ${avatar === av ? 'active' : ''}`}
                      aria-label={`Avatar ${idx + 1}`}
                      aria-pressed={avatar === av}
                    >
                      <img src={av} alt="Avatar option" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-2 border-t border-[var(--hairline)] col gap-2">
                <div className="row between gap-2">
                  <div className="row gap-2 min-w-0">
                    <img
                      src="https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png"
                      alt="Google"
                      className="w-5 h-5 shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="small font-semibold block truncate">
                        {user.isLoggedIn ? user.email : 'Google Account Sync'}
                      </span>
                      <span className="tiny muted block truncate">
                        {user.isLoggedIn
                          ? 'Permanent Firestore & Storage active'
                          : 'Sign in with Google to save across devices'}
                      </span>
                    </div>
                  </div>
                  {user.isLoggedIn ? (
                    <button
                      type="button"
                      onClick={() => {
                        void logout();
                        setIsSettingsOpen(false);
                      }}
                      className="btn btn-sm"
                    >
                      {t.signOut}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setIsSettingsOpen(false);
                        setIsAuthModalOpen(true);
                      }}
                      className="btn btn-sm btn-primary"
                    >
                      <UserIcon className="w-3.5 h-3.5" />
                      <span>{t.signInWithGoogle}</span>
                    </button>
                  )}
                </div>
              </div>
            </section>
          </div>

          {toastMessage && (
            <div className="dim-message justify-center" role="status">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>{toastMessage}</span>
            </div>
          )}

          <div className="row between wrap pt-2 border-t border-[var(--hairline)]">
            <button
              type="button"
              onClick={() => setIsSettingsOpen(false)}
              className="btn btn-ghost"
            >
              {language === 'km' ? 'បោះបង់' : 'Cancel'}
            </button>
            <button type="submit" className="btn btn-accent">
              <Save className="w-4 h-4" />
              <span>{t.saveSettings}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
