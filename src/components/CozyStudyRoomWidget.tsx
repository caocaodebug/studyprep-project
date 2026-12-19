import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { cozyAudio } from '../utils/audioSynthesis';
import {
  getSanctuaryPrefs,
  saveSanctuaryPrefs,
  playSanctuaryChime,
} from '../utils/sanctuaryEffects';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  CloudRain,
  Coffee,
  Flame,
  Trees,
  BookHeart,
  Music,
  EyeOff,
  Eye,
  Wind,
} from 'lucide-react';

export const CozyStudyRoomWidget: React.FC = () => {
  const { language, t, addStudyMinutes, studyMinutesToday } = useApp();

  const [sessionType, setSessionType] = useState<'focus' | 'break'>('focus');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isCurtainActive, setIsCurtainActive] = useState(false);

  const [activeSound, setActiveSound] = useState<'rain' | 'cafe' | 'fireplace' | 'birds' | null>(null);
  const [volume, setVolume] = useState(0.4);
  const [mistPreset, setMistPreset] = useState<'calm' | 'breeze' | 'mist'>(() => {
    const p = getSanctuaryPrefs();
    if (p.mistOpacity >= 0.85) return 'mist';
    if (p.windSpeed >= 1.4) return 'breeze';
    return 'calm';
  });

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      playSanctuaryChime('complete');
      if (sessionType === 'focus') {
        addStudyMinutes(25);
        setSessionType('break');
        setTimeLeft(5 * 60);
      } else {
        setSessionType('focus');
        setTimeLeft(25 * 60);
      }
      setIsRunning(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft, sessionType]);

  const toggleTimer = () => {
    playSanctuaryChime('tick');
    setIsRunning((r) => !r);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(sessionType === 'focus' ? 25 * 60 : 5 * 60);
  };

  const switchMode = (mode: 'focus' | 'break') => {
    setIsRunning(false);
    setSessionType(mode);
    setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const handleToggleSound = (sound: 'rain' | 'cafe' | 'fireplace' | 'birds') => {
    playSanctuaryChime('tick');
    if (activeSound === sound) {
      cozyAudio.stop();
      setActiveSound(null);
    } else {
      cozyAudio.play(sound, volume);
      setActiveSound(sound);
    }
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    cozyAudio.setVolume(newVol);
  };

  const applyHorizonPreset = (preset: 'calm' | 'breeze' | 'mist') => {
    playSanctuaryChime('tab');
    setMistPreset(preset);
    if (preset === 'calm') {
      saveSanctuaryPrefs({ mistOpacity: 0.45, windSpeed: 0.7 });
    } else if (preset === 'breeze') {
      saveSanctuaryPrefs({ mistOpacity: 0.72, windSpeed: 1.5 });
    } else {
      saveSanctuaryPrefs({ mistOpacity: 0.96, windSpeed: 1.0 });
    }
  };

  useEffect(() => {
    return () => {
      cozyAudio.stop();
    };
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeFormatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const totalDuration = sessionType === 'focus' ? 25 * 60 : 5 * 60;
  const progressPercent = ((totalDuration - timeLeft) / totalDuration) * 100;

  const soundOptions = [
    { id: 'rain', labelKm: 'ភ្លៀងធ្លាក់លើដំបូល', labelEn: 'Window Rain', icon: CloudRain },
    { id: 'cafe', labelKm: 'ហាងកាហ្វេស្ងប់ស្ងាត់', labelEn: 'Cafe Calm', icon: Coffee },
    { id: 'fireplace', labelKm: 'ចង្ក្រានកម្តៅ', labelEn: 'Warm Fireplace', icon: Flame },
    { id: 'birds', labelKm: 'ខ្យល់ព្រៃឈើ', labelEn: 'Forest Breeze', icon: Trees },
  ] as const;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 md:py-8 space-y-6">
      {/* Stepped Focus Sanctuary Ledger Card */}
      <div className="ledger-card">
        <div className="ledger-header flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
              <BookHeart className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-khmer-heading font-bold">
                {language === 'km' ? 'បន្ទប់ស្ងប់ស្ងាត់ & ដង្ហើមផ្ដោតអារម្មណ៍' : 'Cozy Focus Sanctuary'}
              </h1>
              <p className="text-[11px] opacity-80">
                {language === 'km'
                  ? `គោលដៅថ្ងៃនេះ៖ ${studyMinutesToday} ${t.minutesStudied}`
                  : `Today's Focus: ${studyMinutesToday} ${t.minutesStudied}`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCurtainActive((c) => !c)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              isCurtainActive ? 'bg-white text-[#1D1A3E]' : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
          >
            {isCurtainActive ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{language === 'km' ? 'វាំងននផ្ដោតអារម្មណ៍' : 'Focus Curtain'}</span>
          </button>
        </div>

        <div className="p-6 sm:p-10 flex flex-col items-center justify-center space-y-7">
          <div className="flex items-center gap-1 p-1 theme-muted border rounded-xl">
            <button
              onClick={() => switchMode('focus')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                sessionType === 'focus' ? 'theme-surface border shadow-xs' : 'theme-text-muted'
              }`}
            >
              {t.focusSession} (25m)
            </button>
            <button
              onClick={() => switchMode('break')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                sessionType === 'break' ? 'theme-surface border shadow-xs' : 'theme-text-muted'
              }`}
            >
              {t.breakSession} (5m)
            </button>
          </div>

          {/* Pomodoro Ring + Breathing Horizon Halo */}
          <div className="relative w-60 h-60 sm:w-68 sm:h-68 flex items-center justify-center">
            <div
              aria-hidden="true"
              className={`absolute inset-2 rounded-full pointer-events-none transition-opacity duration-500 ${
                isRunning ? 'breath-halo-active opacity-100' : 'opacity-25'
              }`}
              style={{
                background:
                  'radial-gradient(circle, transparent 54%, var(--bubble-glow-1) 76%, transparent 94%)',
              }}
            />

            <svg className="w-full h-full transform -rotate-90 relative z-10">
              <circle
                cx="50%"
                cy="50%"
                r="43%"
                stroke="var(--border-cozy)"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="50%"
                cy="50%"
                r="43%"
                stroke="var(--accent-primary)"
                className="transition-all duration-1000 ease-linear"
                strokeWidth="10"
                strokeDasharray="270"
                strokeDashoffset={270 - (270 * progressPercent) / 100}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>

            <div className="absolute z-10 flex flex-col items-center">
              <span className="text-4xl sm:text-5xl font-mono font-bold tracking-tight tabular-nums">
                {timeFormatted}
              </span>
              <span className="text-xs theme-text-muted mt-1.5 font-medium">
                {isRunning
                  ? sessionType === 'focus'
                    ? language === 'km'
                      ? 'ដកដង្ហើមវែងៗ · កំពុងផ្ដោត'
                      : 'Deep Focus · Breathe Steady'
                    : language === 'km'
                    ? 'សម្រាកផឹកតែ'
                    : 'Tea Break'
                  : language === 'km'
                  ? 'បានផ្អាក'
                  : 'Paused'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={resetTimer}
              className="p-3 rounded-xl theme-muted border hover:border-[var(--accent-primary)] transition-colors"
              title={t.resetTimer}
              aria-label={t.resetTimer}
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              onClick={toggleTimer}
              className="px-8 py-3.5 rounded-xl theme-accent-bg text-white font-semibold text-sm shadow-md flex items-center gap-2"
            >
              {isRunning ? (
                <>
                  <Pause className="w-5 h-5" />
                  <span>{t.pauseTimer}</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  <span>{t.startTimer}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Horizon Mist & Wind Controls + Ambient Soundscapes (dims gently under Focus Curtain) */}
      <div
        className={`space-y-6 transition-opacity duration-500 ${
          isCurtainActive ? 'opacity-25 hover:opacity-100' : 'opacity-100'
        }`}
      >
        <div className="game-panel p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs font-semibold">
            <Wind className="w-4 h-4 theme-accent-text" />
            <span>{language === 'km' ? 'បរិយាកាសអ័ព្ទ & ខ្យល់ជុំវិញ' : 'Horizon Mist & Wind Atmosphere'}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {([
              { id: 'calm', labelKm: 'ព្រលឹមស្ងប់ស្ងាត់', labelEn: 'Still Dawn' },
              { id: 'breeze', labelKm: 'ខ្យល់បក់រសាត់', labelEn: 'Soft Breeze' },
              { id: 'mist', labelKm: 'អ័ព្ទភ្នំជ្រៅ', labelEn: 'Deep Mist' },
            ] as const).map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyHorizonPreset(preset.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  mistPreset === preset.id
                    ? 'theme-accent-bg text-white border-transparent shadow-xs'
                    : 'theme-muted theme-text-muted'
                }`}
              >
                {language === 'km' ? preset.labelKm : preset.labelEn}
              </button>
            ))}
          </div>
        </div>

        <div className="game-panel p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Music className="w-5 h-5 theme-accent-text" />
              <h3 className="text-base font-khmer-heading font-bold">{t.ambientSounds}</h3>
            </div>

            <div className="flex items-center gap-2">
              {volume === 0 ? (
                <VolumeX className="w-4 h-4 theme-text-muted" />
              ) : (
                <Volume2 className="w-4 h-4 theme-accent-text" />
              )}
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-24 sm:w-32 accent-[var(--accent-primary)] cursor-pointer"
                title="Volume"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {soundOptions.map((opt) => {
              const Icon = opt.icon;
              const isPlaying = activeSound === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleToggleSound(opt.id)}
                  className={`p-4 rounded-2xl border transition-all text-left space-y-2 flex flex-col justify-between ${
                    isPlaying
                      ? 'border-[var(--accent-primary)] theme-accent-soft shadow-sm'
                      : 'theme-muted hover:border-[var(--accent-primary)]/50'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isPlaying ? 'theme-accent-text' : 'theme-text-muted'}`} />
                  <div>
                    <div className={`text-xs font-semibold ${isPlaying ? 'theme-accent-text' : ''}`}>
                      {language === 'km' ? opt.labelKm : opt.labelEn}
                    </div>
                    <div className="text-[10px] theme-text-muted mt-0.5">
                      {isPlaying
                        ? language === 'km'
                          ? 'កំពុងលេង'
                          : 'Playing'
                        : language === 'km'
                        ? 'ចុចដើម្បីស្តាប់'
                        : 'Click to play'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
