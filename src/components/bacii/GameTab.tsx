import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { SubjectId, StudyLesson } from '../../types';
import { ALL_EXTRACTED_LESSONS } from '../../data/extracted';
import { subjectsData } from '../../data/curriculum';
import { MathText } from '../MathText';
import {
  GAME_CATALOG,
  GameModeId,
  GameInfo,
  MemoryMatchData,
  MemoryCard,
  generateMemoryMatch,
  WordScrambleRound,
  generateWordScramble,
  CategorizeItData,
  generateCategorizeIt,
  MissingPieceRound,
  generateMissingPieces,
  SequenceMasterRound,
  generateSequenceMaster,
  RapidRecallQuestion,
  generateRapidRecall,
  generateXoQuestion,
  XoQuestion,
} from '../../utils/gameContentGenerator';
import {
  Layers,
  Shuffle,
  FolderCheck,
  Puzzle,
  ArrowDownUp,
  Zap,
  Grid3X3,
  Award,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  HelpCircle,
  ArrowRight,
  Flame,
  ChevronUp,
  ChevronDown,
  Volume2,
  Trophy,
  Filter,
} from 'lucide-react';

type FlowStep = 'select-game' | 'select-lessons' | 'playing' | 'results';

export const GameTab: React.FC = () => {
  const { language, user, personalFormulas, customLessons, awardGameProgressPoint } = useApp();

  // Active navigation within Game Tab
  const [currentStep, setCurrentStep] = useState<FlowStep>('select-game');
  const [selectedGameId, setSelectedGameId] = useState<GameModeId>('memory-match');

  // Filter selection
  const [selectedSubjectIds, setSelectedSubjectIds] = useState<SubjectId[]>([
    'math',
    'physics',
    'chemistry',
    'biology',
  ]);
  const [selectedLessonIds, setSelectedLessonIds] = useState<string[]>([]);

  // Results state
  const [gameResult, setGameResult] = useState<{
    gameId: GameModeId;
    score: number;
    totalPossible: number;
    accuracyPercent: number;
    isPerfect: boolean;
    pointAwarded: boolean;
    sessionKey: string;
  } | null>(null);

  // Combine standard lessons and custom lessons normalized to StudyLesson
  const allAvailableLessons = useMemo<StudyLesson[]>(() => {
    const normalizedCustom: StudyLesson[] = customLessons.map((cl) => ({
      id: cl.id,
      subjectId: cl.subjectId,
      chapterKm: 'មេរៀនផ្ទាល់ខ្លួន',
      chapterEn: 'Custom Lesson',
      titleKm: cl.titleKm,
      titleEn: cl.titleEn,
      sourceFileName: 'custom',
      sourcePages: '1',
      isStem: true,
      isCustomUploaded: true,
      overviewKm: cl.notesKm || '',
      overviewEn: cl.notesEn || '',
      formulas: cl.formulas || [],
      exercises: cl.exercises || [],
    }));
    return [...ALL_EXTRACTED_LESSONS, ...normalizedCustom];
  }, [customLessons]);

  // Lessons filtered by selected subjects
  const subjectFilteredLessons = useMemo(() => {
    return allAvailableLessons.filter((l) => selectedSubjectIds.includes(l.subjectId));
  }, [allAvailableLessons, selectedSubjectIds]);

  // Default to selecting all lessons under selected subjects when entering
  useEffect(() => {
    if (selectedLessonIds.length === 0 && subjectFilteredLessons.length > 0) {
      setSelectedLessonIds(subjectFilteredLessons.map((l) => l.id));
    }
  }, [subjectFilteredLessons]);

  // Effective lessons selected for the game
  const activeGameLessons = useMemo(() => {
    const list = allAvailableLessons.filter((l) => selectedLessonIds.includes(l.id));
    return list.length > 0 ? list : subjectFilteredLessons;
  }, [allAvailableLessons, selectedLessonIds, subjectFilteredLessons]);

  const activeGameInfo = useMemo(() => {
    return GAME_CATALOG.find((g) => g.id === selectedGameId) || GAME_CATALOG[0];
  }, [selectedGameId]);

  // Start playing a selected game
  const handleStartGame = () => {
    setCurrentStep('playing');
  };

  // When game completes
  const handleGameOver = async (score: number, totalPossible: number) => {
    const accuracy = totalPossible > 0 ? Math.round((score / totalPossible) * 100) : 0;
    const isPerfect = score >= totalPossible && totalPossible > 0;
    const sessionKey = `${selectedGameId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    let pointAwarded = false;
    if (isPerfect) {
      pointAwarded = await awardGameProgressPoint(sessionKey);
    }

    setGameResult({
      gameId: selectedGameId,
      score,
      totalPossible,
      accuracyPercent: accuracy,
      isPerfect,
      pointAwarded,
      sessionKey,
    });

    setCurrentStep('results');
  };

  const handlePlayAgain = () => {
    setCurrentStep('playing');
  };

  const handleChooseAnotherGame = () => {
    setCurrentStep('select-game');
  };

  // Toggle subject selection
  const toggleSubject = (subId: SubjectId) => {
    setSelectedSubjectIds((prev) => {
      const exists = prev.includes(subId);
      if (exists) {
        if (prev.length === 1) return prev; // Keep at least one
        const next = prev.filter((id) => id !== subId);
        // prune unselected lesson IDs
        setSelectedLessonIds((lIds) =>
          lIds.filter((lid) => {
            const l = allAvailableLessons.find((item) => item.id === lid);
            return l && next.includes(l.subjectId);
          })
        );
        return next;
      } else {
        const next = [...prev, subId];
        // add new lessons of this subject
        const newLessons = allAvailableLessons.filter((l) => l.subjectId === subId).map((l) => l.id);
        setSelectedLessonIds((lIds) => [...new Set([...lIds, ...newLessons])]);
        return next;
      }
    });
  };

  const toggleLesson = (lessonId: string) => {
    setSelectedLessonIds((prev) => {
      if (prev.includes(lessonId)) {
        if (prev.length === 1) return prev; // keep at least 1
        return prev.filter((id) => id !== lessonId);
      } else {
        return [...prev, lessonId];
      }
    });
  };

  const selectAllFilteredLessons = () => {
    setSelectedLessonIds(subjectFilteredLessons.map((l) => l.id));
  };

  const clearAllExceptFirst = () => {
    if (subjectFilteredLessons.length > 0) {
      setSelectedLessonIds([subjectFilteredLessons[0].id]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Game Tab Header & Mastery KPI Banner */}
      <div className="game-panel p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold theme-accent-text">
            <Trophy className="w-4 h-4" />
            <span>
              {language === 'km'
                ? '៧ ហ្គេមរៀនសូត្រស្វ័យប្រវត្ត · ប្រព័ន្ធ Mastery Points'
                : '7 Adaptive Educational Games · 100% Mastery Points'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-khmer-heading font-bold">
            {language === 'km' ? 'ហ្គេមពង្រឹងចំណេះដឹង (Study Games)' : 'Study Master Games'}
          </h2>
          <p className="text-xs theme-text-muted">
            {language === 'km'
              ? 'ជ្រើសរើសហ្គេម មុខវិជ្ជា និងមេរៀន។ បញ្ចប់ដោយជោគជ័យ ១០០% ដើម្បីទទួលបាន ១ ពិន្ទុ Mastery ទៅកាន់ Progress!'
              : 'Choose a game, subjects and lessons. Score a perfect 100% to earn 1 Progress Mastery Point!'}
          </p>
        </div>

        {/* Game Mastery Points pill badge */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="theme-muted border rounded-2xl px-4 py-2.5 flex items-center gap-3 shadow-inner">
            <div className="w-9 h-9 rounded-xl theme-accent-bg text-white flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] theme-text-muted font-medium">
                {language === 'km' ? 'ពិន្ទុ Game Mastery' : 'Game Mastery'}
              </div>
              <div className="text-lg font-mono font-bold leading-tight">
                {user.gamePoints || 0}{' '}
                <span className="text-xs font-normal theme-text-muted">pts</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STEP 1: SELECT GAME */}
      {currentStep === 'select-game' && (
        <div className="space-y-6 game-pop-in">
          <div className="flex items-center justify-between">
            <h3 className="text-base sm:text-lg font-khmer-heading font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 theme-accent-text" />
              <span>{language === 'km' ? 'ជ្រើសរើសហ្គេមដើម្បីលេង' : 'Choose a Game Mode'}</span>
            </h3>
            <span className="text-xs theme-text-muted font-mono">7 Modes Available</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {GAME_CATALOG.map((g) => {
              const isSelected = selectedGameId === g.id;
              const IconComp =
                g.id === 'memory-match'
                  ? Layers
                  : g.id === 'word-scramble'
                  ? Shuffle
                  : g.id === 'categorize-it'
                  ? FolderCheck
                  : g.id === 'missing-pieces'
                  ? Puzzle
                  : g.id === 'sequence-master'
                  ? ArrowDownUp
                  : g.id === 'rapid-recall'
                  ? Zap
                  : Grid3X3;

              return (
                <div
                  key={g.id}
                  onClick={() => {
                    setSelectedGameId(g.id);
                  }}
                  className={`game-panel p-5 cursor-pointer transition-all flex flex-col justify-between gap-4 rounded-3xl border-2 ${
                    isSelected
                      ? 'ring-2 ring-blue-500/40 shadow-lg'
                      : 'hover:border-[var(--accent)]/40 hover:-translate-y-0.5'
                  }`}
                  style={{
                    borderColor: isSelected ? g.accentColor : undefined,
                  }}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div
                        className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-sm"
                        style={{ backgroundColor: g.accentColor }}
                      >
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span
                        className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                        style={{
                          backgroundColor: `${g.accentColor}18`,
                          color: g.accentColor,
                        }}
                      >
                        {g.badge}
                      </span>
                    </div>

                    <h4 className="font-khmer-heading font-bold text-base sm:text-lg leading-snug">
                      {language === 'km' ? g.titleKm : g.titleEn}
                    </h4>

                    <p className="text-xs theme-text-muted line-clamp-2">
                      {language === 'km' ? g.taglineKm : g.taglineEn}
                    </p>

                    <div className="pt-2 border-t border-[var(--border-subtle)] space-y-1">
                      <div className="text-[11px] font-bold theme-text-muted">
                        {language === 'km' ? 'លក្ខខណ្ឌលេង៖' : 'Game Rules:'}
                      </div>
                      <ul className="text-[11px] theme-text-muted space-y-0.5 list-disc list-inside">
                        {(language === 'km' ? g.rulesKm : g.rulesEn).slice(0, 2).map((r, idx) => (
                          <li key={idx} className="line-clamp-1">
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedGameId(g.id);
                      setCurrentStep('select-lessons');
                    }}
                    className="w-full py-2.5 px-4 rounded-2xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 text-white transition-all shadow-sm"
                    style={{ backgroundColor: g.accentColor }}
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{language === 'km' ? 'ជ្រើសរើសហ្គេមនេះ' : 'Select Game'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 2: MULTI-SUBJECT & MULTI-LESSON SELECTOR */}
      {currentStep === 'select-lessons' && (
        <div className="space-y-6 game-pop-in">
          {/* Breadcrumb & Selected Game Summary */}
          <div className="game-panel p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-sm"
                style={{ backgroundColor: activeGameInfo.accentColor }}
              >
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-semibold theme-text-muted">
                  {language === 'km' ? 'ជំហានទី ២ / ៣ · កំណត់មុខវិជ្ជា & មេរៀន' : 'Step 2 / 3 · Select Curriculum'}
                </span>
                <h3 className="text-lg font-khmer-heading font-bold">
                  {language === 'km' ? activeGameInfo.titleKm : activeGameInfo.titleEn}
                </h3>
              </div>
            </div>

            <button
              onClick={() => setCurrentStep('select-game')}
              className="theme-button-outline px-4 py-2 rounded-2xl text-xs font-medium self-start sm:self-auto"
            >
              ← {language === 'km' ? 'ប្ដូរហ្គេម' : 'Change Game'}
            </button>
          </div>

          {/* Subjects Multi-Select */}
          <div className="game-panel p-5 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-khmer-heading font-bold flex items-center gap-2">
                <Filter className="w-4 h-4 theme-accent-text" />
                <span>{language === 'km' ? '១. ជ្រើសរើសមុខវិជ្ជា (ជ្រើសបានច្រើន)' : '1. Select Subjects (Multi-select)'}</span>
              </label>
              <span className="text-xs theme-text-muted">
                {selectedSubjectIds.length} {language === 'km' ? 'មុខវិជ្ជាបានជ្រើស' : 'selected'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {subjectsData.map((sub) => {
                const isSelected = selectedSubjectIds.includes(sub.id);
                return (
                  <button
                    key={sub.id}
                    onClick={() => toggleSubject(sub.id)}
                    className={`p-3 rounded-2xl text-left border transition-all flex flex-col gap-1.5 ${
                      isSelected
                        ? 'theme-accent-soft border-[var(--accent)] font-semibold'
                        : 'border-[var(--border-subtle)] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold font-mono">{sub.code}</span>
                      <div
                        className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                          isSelected ? 'bg-[var(--accent)] border-[var(--accent)]' : 'border-current'
                        }`}
                      >
                        {isSelected && <span className="text-white text-[9px]">✓</span>}
                      </div>
                    </div>
                    <span className="text-xs line-clamp-1">{language === 'km' ? sub.nameKm : sub.nameEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lessons Multi-Select */}
          <div className="game-panel p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <label className="text-sm font-khmer-heading font-bold">
                  {language === 'km' ? '២. ជ្រើសរើសមេរៀនជាក់លាក់ (ជ្រើសបានច្រើន)' : '2. Select Lessons (Multi-select)'}
                </label>
                <div className="text-xs theme-text-muted">
                  {selectedLessonIds.length} / {subjectFilteredLessons.length}{' '}
                  {language === 'km' ? 'មេរៀនត្រូវបានដកស្រង់ទិន្នន័យ' : 'lessons in active pool'}
                </div>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  onClick={selectAllFilteredLessons}
                  className="px-3 py-1.5 rounded-xl text-xs theme-button-secondary font-medium"
                >
                  {language === 'km' ? 'ជ្រើសទាំងអស់' : 'Select All'}
                </button>
                <button
                  onClick={clearAllExceptFirst}
                  className="px-3 py-1.5 rounded-xl text-xs theme-button-outline font-medium"
                >
                  {language === 'km' ? 'ទុកតែ ១' : 'Single Lesson'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-h-80 overflow-y-auto p-1 border border-[var(--border-subtle)] rounded-2xl">
              {subjectFilteredLessons.map((l) => {
                const isChecked = selectedLessonIds.includes(l.id);
                const subMeta = subjectsData.find((s) => s.id === l.subjectId);
                const formulaCount = (l.formulas || []).length;
                return (
                  <div
                    key={l.id}
                    onClick={() => toggleLesson(l.id)}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-start gap-2.5 ${
                      isChecked
                        ? 'theme-accent-soft border-[var(--accent)] font-medium'
                        : 'border-[var(--border-subtle)] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}}
                      className="mt-0.5 rounded accent-[var(--accent)] cursor-pointer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 text-[10px] theme-text-muted">
                        <span className="font-semibold">{subMeta?.nameKm || l.subjectId}</span>
                        <span>·</span>
                        <span>{l.chapterKm}</span>
                      </div>
                      <div className="font-semibold leading-snug">
                        <MathText text={language === 'km' ? l.titleKm : l.titleEn} />
                      </div>
                      <div className="text-[10px] theme-text-muted">
                        {formulaCount} {language === 'km' ? 'រូបមន្ត' : 'formulas'}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Launch Action */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={() => setCurrentStep('select-game')}
              className="theme-button-outline px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium"
            >
              {language === 'km' ? 'ថយក្រោយ' : 'Back'}
            </button>
            <button
              onClick={handleStartGame}
              className="px-6 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-white flex items-center gap-2 shadow-lg hover:brightness-110 active:scale-95 transition-all"
              style={{ backgroundColor: activeGameInfo.accentColor }}
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{language === 'km' ? 'ចាប់ផ្ដើមលេងឥឡូវនេះ!' : 'Start Playing Now!'}</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: PLAYING CURRENT GAME ENGINE */}
      {currentStep === 'playing' && (
        <div className="space-y-4 game-pop-in">
          {/* Top Bar with Exit and Game Info */}
          <div className="game-panel p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span
                className="w-3 h-3 rounded-full animate-pulse"
                style={{ backgroundColor: activeGameInfo.accentColor }}
              />
              <span className="font-khmer-heading font-bold text-sm sm:text-base">
                {language === 'km' ? activeGameInfo.titleKm : activeGameInfo.titleEn}
              </span>
              <span className="text-xs theme-text-muted hidden sm:inline">
                ({activeGameLessons.length} {language === 'km' ? 'មេរៀនសកម្ម' : 'lessons active'})
              </span>
            </div>

            <button
              onClick={() => setCurrentStep('select-lessons')}
              className="theme-button-outline px-3 py-1.5 rounded-xl text-xs font-medium"
            >
              ✕ {language === 'km' ? 'ចាកចេញ' : 'Quit'}
            </button>
          </div>

          {/* Render Active Engine */}
          {selectedGameId === 'memory-match' && (
            <MemoryMatchEngine
              lessons={activeGameLessons}
              personalFormulas={personalFormulas}
              onFinish={handleGameOver}
            />
          )}

          {selectedGameId === 'word-scramble' && (
            <WordScrambleEngine lessons={activeGameLessons} onFinish={handleGameOver} />
          )}

          {selectedGameId === 'categorize-it' && (
            <CategorizeItEngine
              lessons={activeGameLessons}
              selectedSubjects={selectedSubjectIds}
              onFinish={handleGameOver}
            />
          )}

          {selectedGameId === 'missing-pieces' && (
            <MissingPiecesEngine lessons={activeGameLessons} onFinish={handleGameOver} />
          )}

          {selectedGameId === 'sequence-master' && (
            <SequenceMasterEngine lessons={activeGameLessons} onFinish={handleGameOver} />
          )}

          {selectedGameId === 'rapid-recall' && (
            <RapidRecallEngine lessons={activeGameLessons} onFinish={handleGameOver} />
          )}

          {selectedGameId === 'xo-challenge' && (
            <XoChallengeEngine lessons={activeGameLessons} onFinish={handleGameOver} />
          )}
        </div>
      )}

      {/* STEP 4: RESULTS MODAL / SUMMARY */}
      {currentStep === 'results' && gameResult && (
        <div className="game-panel p-6 sm:p-8 max-w-xl mx-auto space-y-6 text-center game-pop-in">
          <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center text-white shadow-xl"
            style={{
              backgroundColor: gameResult.isPerfect ? '#10B981' : activeGameInfo.accentColor,
            }}
          >
            {gameResult.isPerfect ? <Trophy className="w-10 h-10 animate-bounce" /> : <Award className="w-10 h-10" />}
          </div>

          <div className="space-y-1.5">
            <h3 className="text-2xl font-khmer-heading font-bold">
              {gameResult.isPerfect
                ? language === 'km'
                  ? '🎉 អបអរសាទរ! សម្រេចបាន ១០០%!'
                  : '🎉 Congratulations! 100% Mastered!'
                : language === 'km'
                ? 'លទ្ធផលនៃការប្រកួត'
                : 'Game Completed!'}
            </h3>
            <p className="text-xs sm:text-sm theme-text-muted">
              {language === 'km' ? activeGameInfo.titleKm : activeGameInfo.titleEn}
            </p>
          </div>

          {/* Score card */}
          <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
            <div className="theme-muted border rounded-2xl p-4">
              <div className="text-xs theme-text-muted">{language === 'km' ? 'ពិន្ទុទទួលបាន' : 'Score'}</div>
              <div className="text-2xl font-mono font-bold mt-1">
                {gameResult.score} / {gameResult.totalPossible}
              </div>
            </div>

            <div className="theme-muted border rounded-2xl p-4">
              <div className="text-xs theme-text-muted">{language === 'km' ? 'ភាពសុក្រឹត' : 'Accuracy'}</div>
              <div
                className={`text-2xl font-mono font-bold mt-1 ${
                  gameResult.isPerfect ? 'text-emerald-500' : 'theme-accent-text'
                }`}
              >
                {gameResult.accuracyPercent}%
              </div>
            </div>
          </div>

          {/* Progress Mastery Award Notice */}
          <div
            className={`p-4 rounded-2xl text-xs sm:text-sm border text-left flex items-start gap-3 ${
              gameResult.isPerfect
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-300'
                : 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-300'
            }`}
          >
            {gameResult.isPerfect ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500 mt-0.5" />
            ) : (
              <HelpCircle className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
            )}
            <div>
              <div className="font-bold">
                {gameResult.isPerfect
                  ? language === 'km'
                    ? gameResult.pointAwarded
                      ? '✓ បន្ថែម ១ ពិន្ទុ Mastery ទៅកាន់ Progress របស់អ្នក!'
                      : '✓ វគ្គនេះសម្រេចបាន ១០០% រួចហើយ (គ្មានពិន្ទុស្ទួន)'
                    : gameResult.pointAwarded
                    ? '✓ +1 Progress Point earned & saved to your profile!'
                    : '✓ 100% already recorded for this session'
                  : language === 'km'
                  ? 'មិនទាន់គ្រប់ ១០០% (០ ពិន្ទុ)'
                  : 'Below 100% (0 points awarded)'}
              </div>
              <div className="text-xs opacity-90 mt-0.5">
                {gameResult.isPerfect
                  ? language === 'km'
                    ? 'ពិន្ទុនេះត្រូវបានកត់ត្រាក្នុងទំព័រ Progress ដោយជោគជ័យ។'
                    : 'Transferred directly to your BACII Progress tracking.'
                  : language === 'km'
                  ? 'យោងតាមលក្ខខណ្ឌ Mastery មានតែការឆ្លើយត្រូវ ១០០% ប៉ុណ្ណោះដែលទទួលបានពិន្ទុ Progress។ សូមព្យាយាមម្តងទៀត!'
                  : 'Only a perfect 100% completion earns a Progress point. Play again with fresh variations to reach 100%!'}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={handlePlayAgain}
              className="w-full sm:w-auto px-6 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-white flex items-center justify-center gap-2 shadow-md hover:brightness-110 transition-all"
              style={{ backgroundColor: activeGameInfo.accentColor }}
            >
              <RotateCcw className="w-4 h-4" />
              <span>{language === 'km' ? 'លេងម្ដងទៀត (សំណួរថ្មី)' : 'Play Again (Fresh Pool)'}</span>
            </button>
            <button
              onClick={handleChooseAnotherGame}
              className="w-full sm:w-auto theme-button-outline px-6 py-2.5 rounded-2xl text-xs sm:text-sm font-medium"
            >
              {language === 'km' ? 'ជ្រើសរើសហ្គេមផ្សេង' : 'Choose Another Game'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// =============================================================
// ENGINE 1: MEMORY MATCH
// =============================================================
const MemoryMatchEngine: React.FC<{
  lessons: StudyLesson[];
  personalFormulas: any[];
  onFinish: (score: number, total: number) => void;
}> = ({ lessons, personalFormulas, onFinish }) => {
  const { language } = useApp();
  const [matchData, setMatchData] = useState<MemoryMatchData>(() =>
    generateMemoryMatch(lessons, personalFormulas)
  );
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const handleCardClick = (card: MemoryCard) => {
    if (isLocked) return;
    if (flippedUids.includes(card.uid)) return;
    if (matchedPairIds.includes(card.pairId)) return;

    if (flippedUids.length === 0) {
      setFlippedUids([card.uid]);
      return;
    }

    if (flippedUids.length === 1) {
      const firstUid = flippedUids[0];
      const firstCard = matchData.cards.find((c) => c.uid === firstUid);
      if (!firstCard) return;

      const nextFlipped = [firstUid, card.uid];
      setFlippedUids(nextFlipped);

      if (firstCard.pairId === card.pairId) {
        // Matched!
        const nextMatched = [...matchedPairIds, card.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedUids([]);

        // Check if finished
        if (nextMatched.length === matchData.totalPairs) {
          setTimeout(() => {
            // Perfect if mistakes === 0
            const score = mistakes === 0 ? matchData.totalPairs : Math.max(1, matchData.totalPairs - mistakes);
            onFinish(score, matchData.totalPairs);
          }, 800);
        }
      } else {
        // Mismatched
        setMistakes((m) => m + 1);
        setIsLocked(true);
        setTimeout(() => {
          setFlippedUids([]);
          setIsLocked(false);
        }, 1100);
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Stats row */}
      <div className="flex items-center justify-between text-xs font-mono theme-text-muted px-2">
        <div>
          {language === 'km' ? 'គូបានផ្គូផ្គង៖' : 'Pairs Matched:'}{' '}
          <span className="font-bold theme-text">
            {matchedPairIds.length} / {matchData.totalPairs}
          </span>
        </div>
        <div>
          {language === 'km' ? 'ផ្គូផ្គងខុស៖' : 'Mistakes:'}{' '}
          <span className={`font-bold ${mistakes > 0 ? 'text-amber-500' : 'text-emerald-500'}`}>
            {mistakes}
          </span>
        </div>
      </div>

      {/* Grid of memory cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {matchData.cards.map((card) => {
          const isFlipped = flippedUids.includes(card.uid) || matchedPairIds.includes(card.pairId);
          const isMatched = matchedPairIds.includes(card.pairId);

          return (
            <div
              key={card.uid}
              onClick={() => handleCardClick(card)}
              className={`h-36 sm:h-40 rounded-2xl p-3 flex flex-col justify-between cursor-pointer transition-all duration-300 select-none border-2 ${
                isMatched
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
                  : isFlipped
                  ? 'theme-surface border-blue-500 shadow-md scale-[1.02]'
                  : 'bg-[var(--bg-muted)] border-[var(--border-subtle)] hover:border-blue-400 hover:shadow-sm'
              }`}
            >
              {isFlipped ? (
                <>
                  <div className="flex items-center justify-between text-[10px] theme-text-muted font-semibold">
                    <span className="truncate max-w-[80px]">{card.category}</span>
                    <span className="font-mono text-blue-500">
                      {card.side === 'A' ? '🏷️ ឈ្មោះ' : '💡 រូបមន្ត/អត្ថន័យ'}
                    </span>
                  </div>

                  <div className="my-auto text-center px-1 w-full overflow-hidden">
                    <div className="text-xs sm:text-sm font-semibold leading-snug overflow-x-auto py-0.5">
                      <MathText text={card.label} />
                    </div>
                    {card.detail && (
                      <div className="text-[10px] theme-text-muted mt-1 leading-snug overflow-x-auto">
                        <MathText text={card.detail} />
                      </div>
                    )}
                  </div>

                  <div className="text-[9px] text-right font-mono theme-text-muted">
                    {isMatched ? '✓ MATCHED' : 'OPEN'}
                  </div>
                </>
              ) : (
                <div className="h-full flex flex-col items-center justify-center gap-1.5 opacity-60">
                  <div className="w-8 h-8 rounded-full border border-dashed border-current flex items-center justify-center font-bold text-xs">
                    ?
                  </div>
                  <span className="text-[10px] font-mono">TAP TO FLIP</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// =============================================================
// ENGINE 2: WORD SCRAMBLE
// =============================================================
const WordScrambleEngine: React.FC<{
  lessons: StudyLesson[];
  onFinish: (score: number, total: number) => void;
}> = ({ lessons, onFinish }) => {
  const { language } = useApp();
  const rounds = useMemo(() => generateWordScramble(lessons), [lessons]);
  const [roundIdx, setRoundIdx] = useState(0);
  const [currentScore, setCurrentScore] = useState(0);
  const [selectedTiles, setSelectedTiles] = useState<Array<{ token: string; sourceIdx: number }>>([]);
  const [availableIndices, setAvailableIndices] = useState<number[]>([]);
  const [checkedState, setCheckedState] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const curRound = rounds[roundIdx] || rounds[0];

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (curRound) {
      setSelectedTiles([]);
      setAvailableIndices(curRound.scrambledTokens.map((_, i) => i));
      setCheckedState('idle');
    }
  }, [roundIdx, curRound]);

  const handlePickToken = (token: string, idx: number) => {
    if (checkedState !== 'idle') return;
    if (!availableIndices.includes(idx)) return;
    setSelectedTiles((prev) => [...prev, { token, sourceIdx: idx }]);
    setAvailableIndices((prev) => prev.filter((i) => i !== idx));
  };

  const handleReturnToken = (tileIdx: number) => {
    if (checkedState !== 'idle') return;
    const removed = selectedTiles[tileIdx];
    if (!removed) return;
    setSelectedTiles((prev) => prev.filter((_, i) => i !== tileIdx));
    setAvailableIndices((prev) =>
      prev.includes(removed.sourceIdx) ? prev : [...prev, removed.sourceIdx].sort((a, b) => a - b)
    );
  };

  const handleClear = () => {
    if (checkedState !== 'idle') return;
    setSelectedTiles([]);
    setAvailableIndices(curRound.scrambledTokens.map((_, i) => i));
  };

  const handleVerify = () => {
    if (checkedState !== 'idle' || selectedTiles.length === 0) return;
    const tokens = selectedTiles.map((t) => t.token);
    const constructed = curRound.isWordLevel ? tokens.join(' ') : tokens.join('');
    const target = curRound.targetTerm;

    const normalize = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();
    const isMatch = normalize(constructed) === normalize(target);

    if (isMatch) {
      setCheckedState('correct');
      const nextScore = currentScore + 1;
      setCurrentScore(nextScore);

      timeoutRef.current = setTimeout(() => {
        if (roundIdx + 1 < rounds.length) {
          setRoundIdx((r) => r + 1);
        } else {
          onFinish(nextScore, rounds.length);
        }
      }, 1200);
    } else {
      setCheckedState('wrong');
      timeoutRef.current = setTimeout(() => {
        setCheckedState('idle');
        setSelectedTiles([]);
        setAvailableIndices(curRound.scrambledTokens.map((_, i) => i));
      }, 1400);
    }
  };

  return (
    <div className="game-panel p-5 sm:p-7 space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between text-xs font-mono theme-text-muted">
        <span>
          {language === 'km' ? 'ជុំទី' : 'Round'} {roundIdx + 1} / {rounds.length}
        </span>
        <span>
          {language === 'km' ? 'ពិន្ទុ៖' : 'Score:'} {currentScore} / {rounds.length}
        </span>
      </div>

      {/* Clue & Hint */}
      <div className="theme-muted border rounded-2xl p-4 space-y-2 text-center">
        <div className="text-[11px] font-bold theme-accent-text uppercase tracking-wider">
          💡 {language === 'km' ? 'តម្រុយគោលគំនិត' : 'Scientific Clue'}
        </div>
        <p className="text-sm sm:text-base font-semibold leading-relaxed">
          <MathText text={language === 'km' ? curRound.hintKm : curRound.hintEn} />
        </p>
      </div>

      {/* Answer Construction Rack */}
      <div className="space-y-2">
        <div className="text-[11px] theme-text-muted text-center font-mono">
          {language === 'km'
            ? 'ចុចលើពាក្យ/អក្សរខាងក្រោមដើម្បីផ្គុំពាក្យ (ចុចលើប្រអប់ដើម្បីដកចេញ)'
            : 'Tap tiles to spell the answer. Tap a placed tile to remove.'}
        </div>

        <div
          className={`min-h-[64px] p-3 rounded-2xl border-2 border-dashed flex flex-wrap items-center justify-center gap-2 transition-all ${
            checkedState === 'correct'
              ? 'border-emerald-500 bg-emerald-500/10'
              : checkedState === 'wrong'
              ? 'border-red-500 bg-red-500/10 animate-shake'
              : 'border-[var(--border-subtle)] bg-[var(--bg-muted)]'
          }`}
        >
          {selectedTiles.length === 0 && (
            <span className="text-xs theme-text-muted italic">
              {language === 'km' ? 'តម្រៀបពាក្យនៅទីនេះ...' : 'Your answer will assemble here...'}
            </span>
          )}

          {selectedTiles.map((tile, idx) => (
            <button
              key={`${tile.sourceIdx}-${idx}`}
              onClick={() => handleReturnToken(idx)}
              className="px-3.5 py-2 rounded-xl theme-accent-bg text-white font-bold text-sm sm:text-base shadow-sm hover:opacity-80 active:scale-95 transition-all"
            >
              <MathText text={tile.token} />
            </button>
          ))}
        </div>
      </div>

      {/* Scrambled Available Tokens */}
      <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
        {curRound.scrambledTokens.map((tok, idx) => {
          const isUsed = !availableIndices.includes(idx);
          return (
            <button
              key={idx}
              disabled={isUsed || checkedState !== 'idle'}
              onClick={() => handlePickToken(tok, idx)}
              className={`px-4 py-2.5 rounded-xl font-bold text-sm sm:text-base border transition-all ${
                isUsed
                  ? 'opacity-20 pointer-events-none border-transparent'
                  : 'theme-surface border-[var(--border-subtle)] hover:border-emerald-500 shadow-sm active:scale-95'
              }`}
            >
              <MathText text={tok} />
            </button>
          );
        })}
      </div>

      {checkedState === 'correct' && curRound.explanationKm && (
        <div className="p-3 rounded-2xl text-xs theme-accent-soft border border-[var(--accent)] text-center game-pop-in">
          <MathText text={curRound.explanationKm} />
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={handleClear}
          disabled={checkedState !== 'idle'}
          className="theme-button-outline px-4 py-2 rounded-xl text-xs font-medium disabled:opacity-40"
        >
          {language === 'km' ? 'សម្អាត (Clear)' : 'Clear'}
        </button>

        <button
          onClick={handleVerify}
          disabled={selectedTiles.length === 0 || checkedState !== 'idle'}
          className="px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 transition-all shadow-md"
        >
          {checkedState === 'correct'
            ? '✓ ត្រឹមត្រូវ!'
            : checkedState === 'wrong'
            ? '✕ មិនទាន់ត្រូវ'
            : language === 'km'
            ? 'ផ្ទៀងផ្ទាត់ (Check)'
            : 'Verify'}
        </button>
      </div>
    </div>
  );
};

// =============================================================
// ENGINE 3: CATEGORIZE IT
// =============================================================
const CategorizeItEngine: React.FC<{
  lessons: StudyLesson[];
  selectedSubjects: SubjectId[];
  onFinish: (score: number, total: number) => void;
}> = ({ lessons, selectedSubjects, onFinish }) => {
  const { language } = useApp();
  const data = useMemo(
    () => generateCategorizeIt(lessons, selectedSubjects),
    [lessons, selectedSubjects]
  );

  const buildEmptyBins = () => {
    const init: Record<string, Array<{ text: string; isCorrect: boolean }>> = {};
    data.categories.forEach((c) => (init[c.id] = []));
    return init;
  };

  const [activeItemIdx, setActiveItemIdx] = useState(0);
  const [sortedItems, setSortedItems] = useState<
    Record<string, Array<{ text: string; isCorrect: boolean }>>
  >(buildEmptyBins);
  const [correctCount, setCorrectCount] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const finishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setActiveItemIdx(0);
    setSortedItems(buildEmptyBins());
    setCorrectCount(0);
    setIsDone(false);
  }, [data]);

  useEffect(() => {
    return () => {
      if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    };
  }, []);

  const currentItem = !isDone ? data.items[activeItemIdx] : undefined;

  const handleCategorize = (categoryId: string) => {
    if (!currentItem || isDone) return;

    const isMatch = currentItem.correctCategoryId === categoryId;
    const nextCorrect = correctCount + (isMatch ? 1 : 0);
    if (isMatch) setCorrectCount(nextCorrect);

    setSortedItems((prev) => ({
      ...prev,
      [categoryId]: [
        ...(prev[categoryId] || []),
        { text: currentItem.text, isCorrect: isMatch },
      ],
    }));

    if (activeItemIdx + 1 < data.items.length) {
      setActiveItemIdx((i) => i + 1);
    } else {
      setIsDone(true);
      finishTimerRef.current = setTimeout(() => {
        onFinish(nextCorrect, data.items.length);
      }, 700);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Progress */}
      <div className="flex items-center justify-between text-xs font-mono theme-text-muted px-2">
        <span>
          {language === 'km' ? 'ធាតុទី៖' : 'Item:'} {Math.min(activeItemIdx + 1, data.items.length)} /{' '}
          {data.items.length}
        </span>
        <span>
          {language === 'km' ? 'ចាត់ថ្នាក់ត្រូវ៖' : 'Accurate:'} {correctCount} / {data.items.length}
        </span>
      </div>

      {/* Active Item Card to Categorize */}
      {currentItem && (
        <div className="game-panel p-6 sm:p-8 text-center space-y-4 border-2 border-amber-500/40 shadow-md">
          <span className="text-[11px] font-bold theme-accent-text uppercase tracking-wider">
            🏷️ {language === 'km' ? 'តើធាតុនេះជាប្រភេទអ្វី?' : 'Sort this concept/formula:'}
          </span>
          <div className="text-base sm:text-xl font-bold py-2 overflow-x-auto">
            <MathText text={currentItem.text} />
          </div>
          {currentItem.hintKm && (
            <div className="text-xs theme-text-muted italic">(<MathText text={currentItem.hintKm} />)</div>
          )}
        </div>
      )}

      {/* Target Category Bins */}
      <div className={`grid grid-cols-1 ${data.categories.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-4`}>
        {data.categories.map((cat) => {
          const itemsInBin = sortedItems[cat.id] || [];
          return (
            <div
              key={cat.id}
              className="theme-surface border-2 rounded-3xl p-4 flex flex-col justify-between gap-3 min-h-[220px]"
              style={{ borderColor: `${cat.color}60` }}
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                  >
                    {language === 'km' ? cat.labelKm : cat.labelEn}
                  </span>
                  <span className="text-xs font-mono theme-text-muted">{itemsInBin.length}</span>
                </div>
              </div>

              {/* Items already dropped here */}
              <div className="flex-1 overflow-y-auto space-y-1.5 py-2">
                {itemsInBin.map((it, idx) => (
                  <div
                    key={idx}
                    className={`text-[11px] p-2 rounded-xl flex items-center justify-between gap-2 border ${
                      it.isCorrect
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                        : 'bg-red-500/10 border-red-500/30 text-red-800 dark:text-red-200'
                    }`}
                  >
                    <span className="min-w-0 flex-1 overflow-x-auto leading-normal">
                      <MathText text={it.text} />
                    </span>
                    <span className="shrink-0">{it.isCorrect ? '✓' : '✕'}</span>
                  </div>
                ))}
              </div>

              {/* Drop / Sort Action Button */}
              <button
                onClick={() => handleCategorize(cat.id)}
                disabled={!currentItem || isDone}
                className="w-full py-2.5 px-3 rounded-2xl text-xs sm:text-sm font-bold text-white transition-all shadow-sm hover:brightness-110 active:scale-95 disabled:opacity-30"
                style={{ backgroundColor: cat.color }}
              >
                📥 {language === 'km' ? `ដាក់ក្នុង ${cat.labelKm}` : `Put in ${cat.labelEn}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// =============================================================
// ENGINE 4: MISSING PIECES (CLOZE)
// =============================================================
const MissingPiecesEngine: React.FC<{
  lessons: StudyLesson[];
  onFinish: (score: number, total: number) => void;
}> = ({ lessons, onFinish }) => {
  const { language } = useApp();
  const rounds = useMemo(() => generateMissingPieces(lessons), [lessons]);
  const [roundIdx, setRoundIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const curRound = rounds[roundIdx] || rounds[0];

  const handleSelectOption = (opt: string) => {
    if (isAnswered) return;
    setSelectedOption(opt);
    setIsAnswered(true);

    const isCorrect = opt === curRound.missingPart;
    if (isCorrect) setScore((s) => s + 1);

    setTimeout(() => {
      if (roundIdx + 1 < rounds.length) {
        setRoundIdx((r) => r + 1);
        setSelectedOption(null);
        setIsAnswered(false);
      } else {
        onFinish(score + (isCorrect ? 1 : 0), rounds.length);
      }
    }, 1500);
  };

  return (
    <div className="game-panel p-5 sm:p-7 space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between text-xs font-mono theme-text-muted">
        <span>
          {language === 'km' ? 'ជុំទី' : 'Round'} {roundIdx + 1} / {rounds.length}
        </span>
        <span>
          {language === 'km' ? 'ពិន្ទុ៖' : 'Score:'} {score} / {rounds.length}
        </span>
      </div>

      {/* Statement with Blank */}
      <div className="theme-muted border rounded-3xl p-6 sm:p-8 text-center space-y-3">
        <span className="text-[11px] font-bold text-purple-500 uppercase tracking-wider">
          🧩 {language === 'km' ? 'បំពេញផ្នែកដែលបានបាត់បង់ [ ? ]' : 'Fill in the missing piece:'}
        </span>
        <div className="text-lg sm:text-2xl font-bold leading-relaxed py-2">
          <MathText text={curRound.stemWithBlank} />
        </div>
      </div>

      {/* 4 Choices */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {curRound.options.map((opt, idx) => {
          const isSelected = selectedOption === opt;
          const isTarget = opt === curRound.missingPart;

          let btnStyle = 'theme-surface border-[var(--border-subtle)] hover:border-purple-500';
          if (isAnswered) {
            if (isTarget) {
              btnStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-bold';
            } else if (isSelected && !isTarget) {
              btnStyle = 'bg-red-500/20 border-red-500 text-red-800 dark:text-red-200';
            } else {
              btnStyle = 'opacity-40 border-[var(--border-subtle)]';
            }
          }

          return (
            <button
              key={idx}
              disabled={isAnswered}
              onClick={() => handleSelectOption(opt)}
              className={`p-4 rounded-2xl border text-sm sm:text-base font-semibold transition-all flex items-center justify-between gap-2 shadow-sm active:scale-95 ${btnStyle}`}
            >
              <div className="min-w-0 flex-1 text-left overflow-x-auto leading-normal py-0.5">
                <MathText text={opt} />
              </div>
              {isAnswered && isTarget && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
              {isAnswered && isSelected && !isTarget && <XCircle className="w-5 h-5 text-red-500 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Explanation when answered */}
      {isAnswered && (
        <div className="p-3.5 rounded-2xl text-xs theme-accent-soft border border-[var(--accent)] text-center game-pop-in">
          <span className="font-bold">{language === 'km' ? 'ពន្យល់៖' : 'Explanation:'} </span>
          <span>
            <MathText text={language === 'km' ? curRound.explanationKm : curRound.explanationEn} />
          </span>
        </div>
      )}
    </div>
  );
};

// =============================================================
// ENGINE 5: SEQUENCE MASTER
// =============================================================
const SequenceMasterEngine: React.FC<{
  lessons: StudyLesson[];
  onFinish: (score: number, total: number) => void;
}> = ({ lessons, onFinish }) => {
  const { language } = useApp();
  const rounds = useMemo(() => generateSequenceMaster(lessons), [lessons]);
  const [roundIdx, setRoundIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [currentSteps, setCurrentSteps] = useState(rounds[0]?.steps || []);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const stepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const curRound = rounds[roundIdx] || rounds[0];

  useEffect(() => {
    return () => {
      if (stepTimerRef.current) clearTimeout(stepTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (curRound) {
      setCurrentSteps(curRound.steps);
      setFeedback('idle');
    }
  }, [roundIdx, curRound]);

  const moveStep = (index: number, direction: 'up' | 'down') => {
    if (feedback !== 'idle') return;
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= currentSteps.length) return;

    const copy = [...currentSteps];
    const temp = copy[index];
    copy[index] = copy[targetIdx];
    copy[targetIdx] = temp;
    setCurrentSteps(copy);
  };

  const handleVerifySequence = () => {
    if (feedback !== 'idle') return;
    // Check if every step matches its correctOrder (1-indexed)
    const isAllCorrect = currentSteps.every((st, idx) => st.correctOrder === idx + 1);

    if (isAllCorrect) {
      setFeedback('correct');
      const nextScore = score + 1;
      setScore(nextScore);

      stepTimerRef.current = setTimeout(() => {
        if (roundIdx + 1 < rounds.length) {
          setRoundIdx((r) => r + 1);
        } else {
          onFinish(nextScore, rounds.length);
        }
      }, 1500);
    } else {
      setFeedback('wrong');
      stepTimerRef.current = setTimeout(() => setFeedback('idle'), 1600);
    }
  };

  return (
    <div className="game-panel p-5 sm:p-7 space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between text-xs font-mono theme-text-muted">
        <span>
          {language === 'km' ? 'វគ្គទី' : 'Sequence'} {roundIdx + 1} / {rounds.length}
        </span>
        <span>
          {language === 'km' ? 'ពិន្ទុ៖' : 'Score:'} {score} / {rounds.length}
        </span>
      </div>

      {/* Challenge Title */}
      <div className="theme-muted border rounded-2xl p-4 text-center space-y-1">
        <span className="text-[11px] font-bold text-pink-500 uppercase tracking-wider">
          🔄 {language === 'km' ? 'តម្រៀបលំដាប់លំដោយត្រឹមត្រូវ' : 'Arrange in Correct Order'}
        </span>
        <h3 className="text-base sm:text-lg font-khmer-heading font-bold">
          <MathText text={language === 'km' ? curRound.titleKm : curRound.titleEn} />
        </h3>
      </div>

      {/* Step Cards with Up/Down buttons */}
      <div className="space-y-2.5">
        {currentSteps.map((step, idx) => (
          <div
            key={step.id}
            className={`p-3.5 sm:p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
              feedback === 'correct'
                ? 'bg-emerald-500/10 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                : feedback === 'wrong'
                ? 'bg-red-500/10 border-red-500'
                : 'theme-surface border-[var(--border-subtle)] hover:border-pink-400'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-7 h-7 rounded-full bg-pink-500/15 text-pink-600 dark:text-pink-300 font-bold text-xs flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <div className="text-xs sm:text-sm font-medium">
                <MathText text={step.text} />
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                disabled={idx === 0 || feedback !== 'idle'}
                onClick={() => moveStep(idx, 'up')}
                className="p-1.5 rounded-lg theme-muted hover:bg-[var(--accent)] hover:text-white disabled:opacity-20 transition-all"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <button
                disabled={idx === currentSteps.length - 1 || feedback !== 'idle'}
                onClick={() => moveStep(idx, 'down')}
                className="p-1.5 rounded-lg theme-muted hover:bg-[var(--accent)] hover:text-white disabled:opacity-20 transition-all"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Submit / Feedback */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-xs theme-text-muted">
          {feedback === 'correct' && '✓ លំដាប់ត្រឹមត្រូវឥតខ្ចោះ!'}
          {feedback === 'wrong' && '✕ លំដាប់មិនទាន់ត្រឹមត្រូវ សូមពិនិត្យឡើងវិញ'}
        </span>

        <button
          onClick={handleVerifySequence}
          disabled={feedback !== 'idle'}
          className="px-6 py-2.5 rounded-2xl font-bold text-xs sm:text-sm text-white bg-pink-600 hover:bg-pink-700 disabled:opacity-50 transition-all shadow-md"
        >
          {language === 'km' ? 'ផ្ទៀងផ្ទាត់លំដាប់ (Submit)' : 'Verify Sequence'}
        </button>
      </div>
    </div>
  );
};

// =============================================================
// ENGINE 6: RAPID MATH / RAPID RECALL (SURVIVAL COUNTDOWN)
// =============================================================
const RapidRecallEngine: React.FC<{
  lessons: StudyLesson[];
  onFinish: (score: number, total: number) => void;
}> = ({ lessons, onFinish }) => {
  const { language } = useApp();
  const questions = useMemo(() => generateRapidRecall(lessons), [lessons]);

  const [qIndex, setQIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30.0);
  const [streak, setStreak] = useState(0);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [wrongAnswersCount, setWrongAnswersCount] = useState(0);
  const [feedbackFlash, setFeedbackFlash] = useState<'correct' | 'wrong' | null>(null);
  const [isGameOver, setIsGameOver] = useState(false);

  const targetCount = 15;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const nextTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const correctCountRef = useRef(0);
  const wrongCountRef = useRef(0);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (nextTimerRef.current) clearTimeout(nextTimerRef.current);
    };
  }, []);

  const curQ = questions[qIndex] || questions[0];

  // Decrement clock by 0.1s continuously without side effects inside setState updater
  useEffect(() => {
    if (isGameOver) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((t) => (t <= 0.1 ? 0 : Math.round((t - 0.1) * 10) / 10));
    }, 100);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isGameOver]);

  // Trigger game over cleanly outside state updater when clock reaches 0
  useEffect(() => {
    if (timeLeft <= 0 && !isGameOver) {
      setIsGameOver(true);
      if (timerRef.current) clearInterval(timerRef.current);
      if (nextTimerRef.current) clearTimeout(nextTimerRef.current);
      const finalCorrect = correctCountRef.current;
      const finalWrong = wrongCountRef.current;
      const finalScore = finalWrong === 0 ? finalCorrect : Math.max(0, finalCorrect - finalWrong);
      onFinishRef.current(finalScore, targetCount);
    }
  }, [timeLeft, isGameOver]);

  const handleAnswer = (optionIdx: number) => {
    if (isGameOver || feedbackFlash !== null) return;

    const isCorrect = optionIdx === curQ.correctIndex;

    if (isCorrect) {
      // User rule: Correct answer adds 1.5 seconds + streak bonus of 1.5 + (x/2) seconds!
      const streakBonus = 1.5 + streak / 2;
      const addedTime = 1.5 + streakBonus;

      setTimeLeft((t) => Math.min(60, Math.round((t + addedTime) * 10) / 10));
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      const nextCorrect = correctAnswersCount + 1;
      correctCountRef.current = nextCorrect;
      setCorrectAnswersCount(nextCorrect);

      setFeedbackFlash('correct');

      if (nextCorrect >= targetCount) {
        setIsGameOver(true);
        if (timerRef.current) clearInterval(timerRef.current);
        const finalScore =
          wrongCountRef.current === 0
            ? nextCorrect
            : Math.max(0, nextCorrect - wrongCountRef.current);
        nextTimerRef.current = setTimeout(() => onFinishRef.current(finalScore, targetCount), 600);
        return;
      }
    } else {
      // User rule: Wrong answers subtract 2 seconds!
      const nextWrong = wrongAnswersCount + 1;
      wrongCountRef.current = nextWrong;
      setWrongAnswersCount(nextWrong);
      setTimeLeft((t) => Math.max(0, Math.round((t - 2.0) * 10) / 10));
      setStreak(0);
      setFeedbackFlash('wrong');
    }

    nextTimerRef.current = setTimeout(() => {
      setFeedbackFlash(null);
      setQIndex((q) => (q + 1 < questions.length ? q + 1 : 0));
    }, 350);
  };

  const timerPercent = Math.min(100, Math.max(0, (timeLeft / 30) * 100));

  return (
    <div className="game-panel p-5 sm:p-7 space-y-6 max-w-xl mx-auto">
      {/* Survival Clock & Streak Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock
              className={`w-5 h-5 ${
                timeLeft < 6 ? 'text-red-500 animate-pulse' : 'text-amber-500'
              }`}
            />
            <span
              className={`text-xl sm:text-2xl font-mono font-bold ${
                timeLeft < 6 ? 'text-red-500 font-extrabold' : ''
              }`}
            >
              {timeLeft.toFixed(1)}s
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs theme-text-muted">
              {language === 'km' ? 'សំណួរទី' : 'Q:'} {correctAnswersCount} / {targetCount}
            </span>
            <div className="flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-600 dark:text-orange-400">
              <Flame className="w-3.5 h-3.5" />
              <span>{streak} Streak</span>
            </div>
          </div>
        </div>

        {/* Descending Timer Bar */}
        <div className="w-full h-2.5 rounded-full bg-[var(--bg-muted)] overflow-hidden">
          <div
            className={`h-full transition-all duration-100 ${
              timeLeft < 6
                ? 'bg-red-500'
                : timeLeft < 15
                ? 'bg-amber-500'
                : 'bg-emerald-500'
            }`}
            style={{ width: `${timerPercent}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div
        className={`theme-muted border rounded-3xl p-6 sm:p-8 text-center space-y-3 transition-colors ${
          feedbackFlash === 'correct'
            ? 'bg-emerald-500/15 border-emerald-500'
            : feedbackFlash === 'wrong'
            ? 'bg-red-500/15 border-red-500'
            : ''
        }`}
      >
        <span className="text-[11px] font-bold text-red-500 uppercase tracking-wider">
          ⚡ {language === 'km' ? 'ឆ្លើយឱ្យបានរហ័ស!' : 'Answer Rapidly!'}
        </span>
        <div className="text-base sm:text-xl font-bold leading-relaxed py-1 overflow-x-auto">
          <MathText text={language === 'km' ? curQ.promptKm : curQ.promptEn} />
        </div>
      </div>

      {/* Rapid Options */}
      <div className="grid grid-cols-1 gap-2.5">
        {curQ.options.map((opt, idx) => (
          <button
            key={idx}
            disabled={isGameOver || feedbackFlash !== null}
            onClick={() => handleAnswer(idx)}
            className="p-3.5 sm:p-4 rounded-2xl theme-surface border border-[var(--border-subtle)] hover:border-red-500 hover:bg-red-500/5 font-semibold text-sm sm:text-base text-left transition-all active:scale-98 shadow-sm flex items-center justify-between gap-2 disabled:opacity-60"
          >
            <div className="min-w-0 flex-1 overflow-x-auto leading-normal py-0.5">
              <MathText text={opt} />
            </div>
            <span className="text-xs font-mono theme-text-muted shrink-0">#{idx + 1}</span>
          </button>
        ))}
      </div>

      {/* Rules Mini Reminder */}
      <div className="text-[10px] theme-text-muted text-center">
        {language === 'km'
          ? 'ត្រូវ = +1.5s + (1.5 + Streak/2)s · ខុស = -2.0s · គោលដៅ៖ ឆ្លើយត្រូវ ១៥ សំណួរ (គ្មានកំហុស)'
          : 'Correct: +1.5s + (1.5+Streak/2)s · Wrong: -2s · Goal: 15 correct (0 mistakes)'}
      </div>
    </div>
  );
};

// =============================================================
// ENGINE 7: XO CHALLENGE (TIC-TAC-TOE WITH QUIZ GATING)
// =============================================================
const XoChallengeEngine: React.FC<{
  lessons: StudyLesson[];
  onFinish: (score: number, total: number) => void;
}> = ({ lessons, onFinish }) => {
  const { language } = useApp();
  // 3x3 board: null | 'X' | 'O'
  const [board, setBoard] = useState<Array<'X' | 'O' | null>>(Array(9).fill(null));
  const [activePlayer, setActivePlayer] = useState<'X' | 'O'>('X');
  const [pendingCell, setPendingCell] = useState<number | null>(null);
  const [currentQuiz, setCurrentQuiz] = useState<XoQuestion | null>(null);
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });
  const [winner, setWinner] = useState<'X' | 'O' | 'draw' | null>(null);

  const botTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const quizScoreRef = useRef(quizScore);
  quizScoreRef.current = quizScore;

  useEffect(() => {
    return () => {
      if (botTimerRef.current) clearTimeout(botTimerRef.current);
      if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    };
  }, []);

  // Check board winner
  const checkWinner = (cells: Array<'X' | 'O' | null>): 'X' | 'O' | 'draw' | null => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8], // rows
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8], // cols
      [0, 4, 8],
      [2, 4, 6], // diags
    ];
    for (const [a, b, c] of lines) {
      if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
        return cells[a];
      }
    }
    if (cells.every((c) => c !== null)) return 'draw';
    return null;
  };

  const handleCellClick = (idx: number) => {
    if (activePlayer !== 'X' || board[idx] || winner || pendingCell !== null) return;

    // Trigger quiz gate question to unlock this cell
    const q = generateXoQuestion(lessons);
    setCurrentQuiz(q);
    setPendingCell(idx);
  };

  const handleAnswerQuiz = (optionIdx: number) => {
    if (pendingCell === null || !currentQuiz || activePlayer !== 'X') return;

    const isCorrect = optionIdx === currentQuiz.correctIndex;
    const nextTotal = quizScore.total + 1;
    const nextCorrect = quizScore.correct + (isCorrect ? 1 : 0);
    const updatedQuizScore = { correct: nextCorrect, total: nextTotal };
    setQuizScore(updatedQuizScore);
    quizScoreRef.current = updatedQuizScore;

    if (isCorrect) {
      // Cell claimed!
      const newBoard = [...board];
      newBoard[pendingCell] = 'X';
      setBoard(newBoard);

      const w = checkWinner(newBoard);
      if (w) {
        setWinner(w);
        setCurrentQuiz(null);
        setPendingCell(null);
        finishTimerRef.current = setTimeout(() => {
          const isMaster = w === 'X' && nextCorrect === nextTotal;
          onFinish(isMaster ? 3 : Math.min(2, nextCorrect), 3);
        }, 1200);
        return;
      }

      // Switch turn to Study Bot ('O')
      setActivePlayer('O');
      setCurrentQuiz(null);
      setPendingCell(null);

      botTimerRef.current = setTimeout(() => {
        makeBotMove(newBoard);
      }, 700);
    } else {
      // Wrong answer forfeits turn!
      setCurrentQuiz(null);
      setPendingCell(null);
      setActivePlayer('O');

      botTimerRef.current = setTimeout(() => {
        makeBotMove(board);
      }, 700);
    }
  };

  const makeBotMove = (currentBoard: Array<'X' | 'O' | null>) => {
    const emptyIndices = currentBoard
      .map((c, i) => (c === null ? i : null))
      .filter((i) => i !== null) as number[];

    if (emptyIndices.length === 0 || checkWinner(currentBoard)) return;

    // Bot picks center, or random empty
    const pick = emptyIndices.includes(4)
      ? 4
      : emptyIndices[Math.floor(Math.random() * emptyIndices.length)];

    const botBoard = [...currentBoard];
    botBoard[pick] = 'O';
    setBoard(botBoard);

    const w = checkWinner(botBoard);
    if (w) {
      setWinner(w);
      finishTimerRef.current = setTimeout(
        () => onFinish(Math.min(2, quizScoreRef.current.correct), 3),
        1200
      );
    } else {
      setActivePlayer('X');
    }
  };

  return (
    <div className="game-panel p-5 sm:p-7 space-y-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between text-xs font-mono theme-text-muted">
        <div>
          {language === 'km' ? 'វេនដើរ៖' : 'Turn:'}{' '}
          <span className="font-bold text-cyan-500">
            {activePlayer === 'X' ? 'អ្នក (Player X)' : 'Study Bot (O)'}
          </span>
        </div>
        <div>
          {language === 'km' ? 'ឆ្លើយត្រូវ៖' : 'Quiz Accuracy:'}{' '}
          <span className="font-bold theme-text">
            {quizScore.correct} / {quizScore.total}
          </span>
        </div>
      </div>

      {/* 3x3 Board */}
      <div className="grid grid-cols-3 gap-3 max-w-[320px] mx-auto">
        {board.map((cell, idx) => (
          <button
            key={idx}
            disabled={activePlayer !== 'X' || cell !== null || winner !== null || pendingCell !== null}
            onClick={() => handleCellClick(idx)}
            className={`h-24 sm:h-28 rounded-2xl border-2 text-3xl font-mono font-bold flex items-center justify-center transition-all ${
              cell === 'X'
                ? 'theme-accent-soft border-[var(--accent)] text-[var(--accent)] shadow-sm'
                : cell === 'O'
                ? 'bg-cyan-500/10 border-cyan-500 text-cyan-600 dark:text-cyan-400 shadow-sm'
                : 'theme-surface border-[var(--border-subtle)] hover:border-cyan-400 active:scale-95 disabled:opacity-75'
            }`}
          >
            {cell}
          </button>
        ))}
      </div>

      {/* Winner Announcement */}
      {winner && (
        <div className="p-4 rounded-2xl text-center font-bold text-sm theme-accent-soft border border-[var(--accent)] game-pop-in">
          {winner === 'X'
            ? language === 'km'
              ? '🎉 អ្នកបានឈ្នះ Study Bot!'
              : '🎉 You won against Study Bot!'
            : winner === 'O'
            ? language === 'km'
              ? '🤖 Study Bot បានឈ្នះ! សូមព្យាយាមម្តងទៀត'
              : '🤖 Study Bot won! Try again!'
            : language === 'km'
            ? '🤝 ស្មើគ្នា (Draw)!'
            : '🤝 It is a Draw!'}
        </div>
      )}

      {/* Quiz Modal / Popover Gating Cell Placement */}
      {currentQuiz && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="game-panel p-6 sm:p-7 max-w-md w-full space-y-4 game-modal-pop border-2 border-cyan-500">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-500 uppercase tracking-wider">
                🧠 {language === 'km' ? 'ឆ្លើយដើម្បីដណ្តើមយកក្រឡា!' : 'Solve to Claim Cell!'}
              </span>
              <span className="text-xs theme-text-muted font-mono">Cell #{pendingCell! + 1}</span>
            </div>

            <div className="text-sm sm:text-base font-semibold leading-relaxed overflow-x-auto">
              <MathText text={language === 'km' ? currentQuiz.promptKm : currentQuiz.promptEn} />
            </div>

            <div className="space-y-2 pt-1">
              {currentQuiz.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswerQuiz(idx)}
                  className="w-full p-3 rounded-xl theme-surface border border-[var(--border-subtle)] hover:border-cyan-500 font-semibold text-xs sm:text-sm text-left transition-all active:scale-98 shadow-sm flex items-center justify-between gap-2"
                >
                  <div className="min-w-0 flex-1 overflow-x-auto leading-normal py-0.5">
                    <MathText text={opt} />
                  </div>
                  <span className="text-[10px] font-mono theme-text-muted shrink-0">#{idx + 1}</span>
                </button>
              ))}
            </div>

            <div className="text-[10px] text-red-500 text-center italic">
              {language === 'km'
                ? '* ប្រយ័ត្ន៖ បើឆ្លើយខុស អ្នកនឹងបាត់បង់វេនដើរភ្លាមៗ!'
                : '* Caution: Wrong answer immediately forfeits your turn!'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
