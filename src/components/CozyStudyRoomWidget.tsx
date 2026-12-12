import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { cozyAudio } from '../utils/audioSynthesis';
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
} from 'lucide-react';

export const CozyStudyRoomWidget: React.FC = () => {
  const { language, t, addStudyMinutes, studyMinutesToday } = useApp();

  const [sessionType, setSessionType] = useState<'focus' | 'break'>('focus');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const [activeSound, setActiveSound] = useState<'rain' | 'cafe' | 'fireplace' | 'birds' | null>(null);
  const [volume, setVolume] = useState(0.4);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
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

  const toggleTimer = () => setIsRunning(!isRunning);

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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 md:py-8 space-y-8">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs theme-accent-text font-semibold theme-accent-soft px-3 py-1 rounded-full">
          <BookHeart className="w-3.5 h-3.5" />
          <span>Cozy Focus Sanctuary</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-khmer-heading font-bold">
          {language === 'km' ? 'បន្ទប់ស្ងប់ស្ងាត់ដើម្បីបង្កើនការចងចាំ' : 'Cozy Ambient Study Room'}
        </h1>
        <p className="text-xs sm:text-sm theme-text-muted max-w-md mx-auto">
          {language === 'km'
            ? 'សម្រួលអារម្មណ៍ បើកសំឡេងភ្លៀង ឬកាហ្វេ និងនាឡិកា Pomodoro ដើម្បីរៀនបាក់ឌុបប្រកបដោយប្រសិទ្ធភាព'
            : 'Settle into a calm study flow with soothing ambient soundscapes and a 25-minute Pomodoro timer.'}
        </p>
      </div>

      <div className="game-panel p-6 sm:p-10 flex flex-col items-center justify-center space-y-6">
        <div className="flex items-center gap-1 p-1 theme-muted border rounded-2xl">
          <button
            onClick={() => switchMode('focus')}
            className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
              sessionType === 'focus' ? 'theme-surface border shadow-xs' : 'theme-text-muted'
            }`}
          >
            {t.focusSession} (25m)
          </button>
          <button
            onClick={() => switchMode('break')}
            className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
              sessionType === 'break' ? 'theme-surface border shadow-xs' : 'theme-text-muted'
            }`}
          >
            {t.breakSession} (5m)
          </button>
        </div>

        <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="50%"
              cy="50%"
              r="44%"
              stroke="var(--border-cozy)"
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              cx="50%"
              cy="50%"
              r="44%"
              stroke="var(--accent-primary)"
              className="transition-all duration-1000 ease-linear"
              strokeWidth="10"
              strokeDasharray="276"
              strokeDashoffset={276 - (276 * progressPercent) / 100}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>

          <div className="absolute flex flex-col items-center">
            <span className="text-4xl sm:text-5xl font-mono font-bold tracking-tight tabular-nums">
              {timeFormatted}
            </span>
            <span className="text-xs theme-text-muted mt-1 font-medium">
              {isRunning
                ? sessionType === 'focus'
                  ? 'Deep Focus'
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
            className="p-3 rounded-2xl theme-muted border"
            title={t.resetTimer}
            aria-label={t.resetTimer}
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          <button
            onClick={toggleTimer}
            className="px-8 py-3.5 rounded-2xl theme-accent-bg text-white font-semibold text-sm shadow-md flex items-center gap-2"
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

        <div className="text-xs theme-text-muted flex items-center gap-2">
          <span>{t.dailyGoal}:</span>
          <span className="font-mono font-bold theme-accent-text">
            {studyMinutesToday} {t.minutesStudied}
          </span>
        </div>
      </div>

      <div className="game-panel p-6 sm:p-8 space-y-5">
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
                  isPlaying ? 'border-[var(--accent-primary)] theme-accent-soft shadow-sm' : 'theme-muted'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className={`w-5 h-5 ${isPlaying ? 'theme-accent-text' : 'theme-text-muted'}`} />
                </div>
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
  );
};
