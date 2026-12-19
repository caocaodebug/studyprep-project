import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { CozyTheme, FontSizePreference } from '../types';
import { getSanctuaryPrefs, saveSanctuaryPrefs, playSanctuaryChime } from '../utils/sanctuaryEffects';
import {
  X,
  Check,
  Palette,
  Save,
  ShieldCheck,
  Type as TypeIcon,
  Sun,
  Moon,
  Wind,
  CloudFog,
  Volume2,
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
    effectKm: string;
    effectEn: string;
    previewBg: string;
    previewAccent: string;
  }[] = [
    {
      id: 'aurora-dawn',
      mode: 'bright',
      nameKm: 'ពន្លឺអរ៉ូរ៉ាព្រឹកព្រលឹម',
      nameEn: 'Aurora Dawn',
      effectKm: 'ផ្កាយធូលីរសាត់ & បន្ទាត់អរ៉ូរ៉ា · Bright',
      effectEn: 'Falling stardust & aurora ribbons · Bright',
      previewBg: '#E8ECF9',
      previewAccent: '#7C5CFF',
    },
    {
      id: 'blossom-dusk',
      mode: 'bright',
      nameKm: 'ច្រាំងផ្កាថ្ងៃលិច',
      nameEn: 'Blossom Dusk',
      effectKm: 'ផ្កាធ្លាក់ & ពន្លឺទឹកឃ្មុំ · Bright',
      effectEn: 'Drifting petals & honey glow · Bright',
      previewBg: '#F7E0D6',
      previewAccent: '#E2536B',
    },
    {
      id: 'midnight-nebula',
      mode: 'dark',
      nameKm: 'រាត្រីអរ៉ូរ៉ា',
      nameEn: 'Midnight Nebula',
      effectKm: 'ផ្កាយរះ & ផ្កាយរលះ · Dark',
      effectEn: 'Constellations & shooting stars · Dark',
      previewBg: '#0B0A20',
      previewAccent: '#A78BFA',
    },
    {
      id: 'emerald-tide',
      mode: 'dark',
      nameKm: 'ទឹកបៃតងភ្លឺខែ',
      nameEn: 'Emerald Tide',
      effectKm: 'អំពិលភ្លឺ & ព្រៃងងឹត · Dark',
      effectEn: 'Bioluminescent fireflies · Dark',
      previewBg: '#06211C',
      previewAccent: '#2DD4A7',
    },
  ];

  const fontSizeOptions: { id: FontSizePreference; labelKm: string; labelEn: string; samplePx: string }[] = [
    { id: 'small', labelKm: 'តូច (Small)', labelEn: 'Small (14px)', samplePx: '14px' },
    { id: 'normal', labelKm: 'ល្មម (Normal)', labelEn: 'Normal (15.5px)', samplePx: '15.5px' },
    { id: 'large', labelKm: 'ធំ (Large)', labelEn: 'Large (17.5px)', samplePx: '17.5px' },
    { id: 'xlarge', labelKm: 'ធំបំផុត (XL)', labelEn: 'Extra Large (19.5px)', samplePx: '19.5px' },
  ];

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    playSanctuaryChime('complete');
    await updateProfile({
      name,
      school,
      stream,
      targetGrade,
      studyGoalMinutes: goalMinutes,
      theme,
      fontSize,
      avatar,
    });
    saveSanctuaryPrefs({ mistOpacity, windSpeed, chimesEnabled });
    setToastMessage(t.savedToast);
    setTimeout(() => {
      setToastMessage(null);
      setIsSettingsOpen(false);
    }, 800);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={() => setIsSettingsOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="ledger-card w-full max-w-2xl shadow-2xl max-h-[92vh] flex flex-col game-modal-pop"
      >
        {/* High-contrast Ledger Crest Header */}
        <div className="ledger-header flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Palette className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-khmer-heading font-bold truncate">
                {t.settingsTitle}
              </h2>
              <p className="text-[11px] opacity-80 truncate">
                {language === 'km'
                  ? 'ស្បែកបរិយាកាស · អ័ព្ទ & ខ្យល់ · ទំហំអក្សរ · គណនីសិស្ស'
                  : 'Lofty themes · Mist & wind controls · Typography · Profile'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsSettingsOpen(false)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors shrink-0"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="overflow-y-auto ledger-rows">
          {/* Font Size */}
          <div className="p-5 sm:p-6 space-y-2.5">
            <label className="flex items-center gap-2 text-xs font-semibold">
              <TypeIcon className="w-4 h-4 theme-accent-text" />
              <span>{language === 'km' ? 'ទំហំអក្សរអាន' : 'Reading Font Size'}</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {fontSizeOptions.map((opt) => {
                const active = fontSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      playSanctuaryChime('tick');
                      setFontSizeState(opt.id);
                      void updateProfile({ fontSize: opt.id });
                    }}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      active
                        ? 'border-[var(--accent-primary)] theme-accent-soft font-bold shadow-xs'
                        : 'border-[var(--border-cozy)] theme-muted opacity-85 hover:opacity-100'
                    }`}
                  >
                    <span className="block font-khmer-heading" style={{ fontSize: opt.samplePx }}>
                      កខ / Aa
                    </span>
                    <span className="text-[11px] theme-text-muted block mt-1">
                      {language === 'km' ? opt.labelKm : opt.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Lofty Cozy Themes */}
          <div className="p-5 sm:p-6 space-y-2.5">
            <label className="block text-xs font-semibold">
              {language === 'km'
                ? 'ស្បែកបរិយាកាស (២ ពន្លឺល្មម · ២ ងងឹត)'
                : 'Atmospheric Themes (2 Bright · 2 Dark)'}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                    className={`p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? 'border-[var(--accent-primary)] ring-1 ring-[var(--accent-primary)] theme-accent-soft'
                        : 'border-[var(--border-cozy)] opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center shrink-0"
                        style={{ backgroundColor: th.previewBg }}
                      >
                        <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: th.previewAccent }} />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-semibold">
                          {th.mode === 'bright' ? (
                            <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          ) : (
                            <Moon className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                          )}
                          <span>{language === 'km' ? th.nameKm : th.nameEn}</span>
                        </div>
                        <span className="text-[11px] theme-text-muted block mt-0.5">
                          {language === 'km' ? th.effectKm : th.effectEn}
                        </span>
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 theme-accent-text shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sanctuary Mist, Wind & Harmonic Chimes */}
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold">
                {language === 'km' ? 'ការកំណត់បរិយាកាសអាកាសធាតុ & សំឡេង' : 'Horizon Mist, Wind & Chimes'}
              </span>
              <button
                type="button"
                onClick={() => {
                  const next = !chimesEnabled;
                  setChimesEnabled(next);
                  saveSanctuaryPrefs({ chimesEnabled: next });
                  if (next) playSanctuaryChime('tick');
                }}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  chimesEnabled ? 'theme-accent-soft theme-accent-text border-[var(--accent-primary)]' : 'theme-muted theme-text-muted'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>
                  {chimesEnabled
                    ? language === 'km'
                      ? 'សំឡេងរោទ៍ស្រាល៖ បើក'
                      : 'Chimes: On'
                    : language === 'km'
                    ? 'សំឡេងរោទ៍៖ បិទ'
                    : 'Chimes: Muted'}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 theme-text-muted font-medium">
                    <CloudFog className="w-3.5 h-3.5 theme-accent-text" />
                    {language === 'km' ? 'កម្រិតអ័ព្ទផ្ទៃក្រោយ' : 'Mist Veil Depth'}
                  </span>
                  <span className="font-mono font-bold tabular-nums theme-accent-text">
                    {Math.round(mistOpacity * 100)}%
                  </span>
                </div>
                <input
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
                  className="w-full accent-[var(--accent-primary)] cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 theme-text-muted font-medium">
                    <Wind className="w-3.5 h-3.5 theme-accent-text" />
                    {language === 'km' ? 'ល្បឿនខ្យល់បក់រសាត់' : 'Wind Drift Speed'}
                  </span>
                  <span className="font-mono font-bold tabular-nums theme-accent-text">
                    {windSpeed.toFixed(1)}x
                  </span>
                </div>
                <input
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
                  className="w-full accent-[var(--accent-primary)] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Avatar & Profile */}
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold theme-text-muted">
                {language === 'km' ? 'រូបតំណាងសិស្ស' : 'Student Avatar'}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{user.isLoggedIn ? 'Firestore Synced' : 'Local Preview'}</span>
              </span>
            </div>

            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {avatarsList.map((av, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setAvatar(av)}
                  className={`w-11 h-11 rounded-xl p-0.5 border-2 transition-all shrink-0 ${
                    avatar === av ? 'border-[var(--accent-primary)] scale-105' : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={av} alt="Avatar option" className="w-full h-full rounded-lg object-cover" />
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold mb-1">{t.studentName}</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 text-xs sm:text-sm theme-muted border rounded-xl focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary)]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">{t.schoolName}</label>
                <input
                  type="text"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 text-xs sm:text-sm theme-muted border rounded-xl focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary)]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">{t.streamLabel}</label>
                <select
                  value={stream}
                  onChange={(e) => setStream(e.target.value as 'science' | 'social')}
                  className="w-full px-3 py-2 text-xs theme-muted border rounded-xl focus:outline-none"
                >
                  <option value="science">{t.scienceStream}</option>
                  <option value="social">{t.socialStream}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">{t.targetGrade}</label>
                <select
                  value={targetGrade}
                  onChange={(e) => setTargetGrade(e.target.value as 'A' | 'B' | 'C')}
                  className="w-full px-3 py-2 text-xs theme-muted border rounded-xl focus:outline-none"
                >
                  <option value="A">និទ្ទេស A (Grade A)</option>
                  <option value="B">និទ្ទេស B (Grade B)</option>
                  <option value="C">និទ្ទេស C (Grade C)</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold">{t.dailyGoalSetting}</label>
                <span className="text-xs font-mono font-bold theme-accent-text tabular-nums">
                  {goalMinutes} {t.minutes}
                </span>
              </div>
              <input
                type="range"
                min="15"
                max="240"
                step="15"
                value={goalMinutes}
                onChange={(e) => setGoalMinutes(parseInt(e.target.value, 10))}
                className="w-full accent-[var(--accent-primary)] cursor-pointer"
              />
            </div>
          </div>

          {/* Google Account Sync & Save Footer */}
          <div className="p-5 sm:p-6 space-y-4">
            <div className="p-3.5 theme-muted rounded-xl border flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src="https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png"
                  alt="Google"
                  className="w-5 h-5 shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-xs font-semibold block truncate">
                    {user.isLoggedIn ? user.email : 'Google Account Sync'}
                  </span>
                  <span className="text-[11px] theme-text-muted block">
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
                  className="text-xs text-rose-600 dark:text-rose-400 hover:underline font-semibold shrink-0"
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
                  className="text-xs theme-accent-text hover:underline font-semibold shrink-0"
                >
                  {t.signInWithGoogle}
                </button>
              )}
            </div>

            {toastMessage && (
              <div className="p-3 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 rounded-xl text-xs text-center font-medium">
                {toastMessage}
              </div>
            )}

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsSettingsOpen(false)}
                className="px-4 py-2 text-xs theme-text-muted rounded-xl"
              >
                {language === 'km' ? 'បោះបង់' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 theme-accent-bg text-white text-xs font-semibold rounded-xl shadow-xs flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                <span>{t.saveSettings}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
