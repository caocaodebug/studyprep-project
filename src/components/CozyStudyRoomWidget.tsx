import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { cozyAudio } from '../utils/audioSynthesis';
import { MathText, toPlainText } from './MathText';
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
  }, [isRunning, timeLeft, sessionType, addStudyMinutes]);

  const toggleTimer = () => {
    playSanctuaryChime('tick');
    setIsRunning((r) => !r);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(sessionType === 'focus' ? 25 * 60 : 5 * 60);
  };

  const switchMode = (mode: 'focus' | 'break') => {
    playSanctuaryChime('tab');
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
  const progressRatio = (totalDuration - timeLeft) / totalDuration;
  const circumference = 2 * Math.PI * 46;

  const soundOptions = [
    { id: 'rain', labelKm: 'ភ្លៀងធ្លាក់លើដំបូល', labelEn: 'Window Rain', icon: CloudRain },
    { id: 'cafe', labelKm: 'ហាងកាហ្វេស្ងប់ស្ងាត់', labelEn: 'Cafe Calm', icon: Coffee },
    { id: 'fireplace', labelKm: 'ចង្ក្រានកម្តៅ', labelEn: 'Warm Fireplace', icon: Flame },
    { id: 'birds', labelKm: 'ខ្យល់ព្រៃឈើ', labelEn: 'Forest Breeze', icon: Trees },
  ] as const;

  return (
    <div className="page-enter max-w-4xl mx-auto">
      <div className={`curtain ${isCurtainActive ? 'on' : ''}`} aria-hidden="true" />

      <div className="page-head">
        <div>
          <span className="eyebrow">
            <BookHeart className="w-3.5 h-3.5" />
            <span>{language === 'km' ? 'បន្ទប់ស្ងប់ស្ងាត់' : 'Focus Room'}</span>
          </span>
          <h1 className="font-khmer-heading mt-2">
            {language === 'km' ? 'បន្ទប់ស្ងប់ស្ងាត់ & ដង្ហើមផ្ដោតអារម្មណ៍' : 'Cozy Focus Sanctuary'}
          </h1>
          <p className="mt-1">
            <MathText
              text={
                language === 'km'
                  ? `គោលដៅថ្ងៃនេះ៖ $${studyMinutesToday}$ ${t.minutesStudied} · កម្មវិធី Pomodoro & សំឡេងបរិយាកាស`
                  : `Today's focus: $${studyMinutesToday}$ ${t.minutesStudied} · Pomodoro breathing ring & local ambient soundscapes`
              }
            />
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playSanctuaryChime('tick');
            setIsCurtainActive((c) => !c);
          }}
          className={`btn btn-sm ${isCurtainActive ? 'btn-accent' : ''}`}
          aria-pressed={isCurtainActive}
        >
          {isCurtainActive ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{language === 'km' ? 'វាំងននផ្ដោតអារម្មណ៍' : 'Focus Curtain'}</span>
        </button>
      </div>

      <div className="col gap-3">
        {/* Pomodoro Breathing Ring Card */}
        <section className="card relative z-[52]">
          <div className="col center gap-3" style={{ paddingBlock: 10 }}>
            <div className="seg" role="tablist" aria-label="Timer session type">
              <button
                type="button"
                role="tab"
                aria-selected={sessionType === 'focus'}
                onClick={() => switchMode('focus')}
                className={sessionType === 'focus' ? 'active' : ''}
              >
                <MathText text={`${t.focusSession} ($25\\text{m}$)`} />
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={sessionType === 'break'}
                onClick={() => switchMode('break')}
                className={sessionType === 'break' ? 'active' : ''}
              >
                <MathText text={`${t.breakSession} ($5\\text{m}$)`} />
              </button>
            </div>

            <div className="timer-ring" role="timer" aria-live="off" aria-label={timeFormatted}>
              <span className={`halo ${isRunning ? '' : 'paused'}`} aria-hidden="true" />
              <svg className="ring-svg" viewBox="0 0 100 100">
                <circle className="ring-track" cx="50" cy="50" r="46" strokeWidth="3.5" />
                <circle
                  className="ring-fill"
                  cx="50"
                  cy="50"
                  r="46"
                  strokeWidth="3.5"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference * (1 - progressRatio)}
                />
              </svg>
              <div className="timer-readout text-center">
                <span className="mono">{timeFormatted}</span>
                <small>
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
                </small>
              </div>
            </div>

            <div className="row center gap-2">
              <button
                type="button"
                onClick={resetTimer}
                className="btn-icon"
                title={toPlainText(t.resetTimer)}
                aria-label={toPlainText(t.resetTimer)}
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={toggleTimer}
                className="btn btn-accent"
                style={{ minWidth: 160 }}
              >
                {isRunning ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>{t.pauseTimer}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>{t.startTimer}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Horizon Presets & Ambient Soundscapes */}
        <div
          className={`col gap-3 transition-opacity duration-500 ${
            isCurtainActive ? 'opacity-30 hover:opacity-100' : 'opacity-100'
          }`}
        >
          <section className="card">
            <div className="row between wrap gap-2">
              <div className="row gap-2">
                <span className="icon-circle">
                  <Wind className="w-4 h-4 text-[var(--accent-text)]" />
                </span>
                <div>
                  <h2 className="card-title font-khmer-heading">
                    {language === 'km' ? 'បរិយាកាសអ័ព្ទ & ខ្យល់ជុំវិញ' : 'Horizon Mist & Wind Atmosphere'}
                  </h2>
                  <p className="tiny muted">
                    {language === 'km' ? 'កែតម្រូវអ័ព្ទផ្ទៃក្រោយភ្លាមៗ' : 'Adjust backdrop mist & drift speed'}
                  </p>
                </div>
              </div>

              <div className="preset-row">
                {([
                  { id: 'calm', labelKm: 'ព្រលឹមស្ងប់ស្ងាត់', labelEn: 'Still Dawn' },
                  { id: 'breeze', labelKm: 'ខ្យល់បក់រសាត់', labelEn: 'Soft Breeze' },
                  { id: 'mist', labelKm: 'អ័ព្ទភ្នំជ្រៅ', labelEn: 'Deep Mist' },
                ] as const).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyHorizonPreset(preset.id)}
                    className={`chip ${mistPreset === preset.id ? 'active' : ''}`}
                    aria-pressed={mistPreset === preset.id}
                  >
                    {language === 'km' ? preset.labelKm : preset.labelEn}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-head wrap">
              <div className="row gap-2">
                <span className="icon-circle">
                  <Music className="w-4 h-4 text-[var(--accent-text)]" />
                </span>
                <div>
                  <h2 className="card-title font-khmer-heading">{t.ambientSounds}</h2>
                  <p className="tiny muted">
                    {language === 'km'
                      ? 'បង្កើតសំឡេងលើឧបករណ៍ផ្ទាល់ដោយមិនបាច់ទាញយក'
                      : 'Synthesized locally on your device'}
                  </p>
                </div>
              </div>

              <div className="row gap-2" style={{ minWidth: 180 }}>
                {volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-[var(--muted)] shrink-0" />
                ) : (
                  <Volume2 className="w-4 h-4 text-[var(--accent-text)] shrink-0" />
                )}
                <div className="gauge-wrap grow" style={{ marginBottom: 0 }}>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={volume}
                    onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                    aria-label={language === 'km' ? 'កម្រិតសំឡេង' : 'Ambient volume'}
                  />
                </div>
                <span className="tiny mono muted shrink-0">
                  <MathText text={`$${Math.round(volume * 100)}\\%$`} />
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {soundOptions.map((opt) => {
                const Icon = opt.icon;
                const isPlaying = activeSound === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleToggleSound(opt.id)}
                    aria-pressed={isPlaying}
                    className={`tile-btn glass flex-col items-start gap-2.5 ${isPlaying ? 'selected' : ''}`}
                    style={{ padding: 16 }}
                  >
                    <span className={`icon-circle ${isPlaying ? 'bg-[var(--accent)] text-[var(--panel-ink)]' : ''}`}>
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="text-left">
                      <div className="text-xs sm:text-sm font-semibold font-khmer-heading">
                        {language === 'km' ? opt.labelKm : opt.labelEn}
                      </div>
                      <div className="tiny muted mt-0.5">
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
          </section>
        </div>
      </div>
    </div>
  );
};
