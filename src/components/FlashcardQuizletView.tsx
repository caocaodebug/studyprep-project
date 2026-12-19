import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { subjectsData } from '../data/curriculum';
import { Flashcard, SubjectId } from '../types';
import { generateFlashcardsFromCompletedLessons } from '../utils/flashcardGenerator';
import { MathText } from './MathText';
import { playSanctuaryChime, upsertActiveSaveSlot } from '../utils/sanctuaryEffects';
import {
  RotateCw,
  CheckCircle2,
  Shuffle,
  HelpCircle,
  ArrowLeft,
  ArrowRight,
  Trophy,
  BookOpen,
} from 'lucide-react';

export const FlashcardQuizletView: React.FC = () => {
  const {
    language,
    t,
    masteredCards,
    markCardMastered,
    markCardLearning,
    selectedSubjectId,
    completedLessons,
    customLessons,
    personalFormulas,
    setCurrentPortal,
    setBaciiTab,
  } = useApp();

  const generatedCards = useMemo(
    () => generateFlashcardsFromCompletedLessons(completedLessons, customLessons, personalFormulas),
    [completedLessons, customLessons, personalFormulas]
  );

  const [activeSubject, setActiveSubject] = useState<string>(selectedSubjectId || 'all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [deckCards, setDeckCards] = useState<Flashcard[]>(generatedCards);
  const [studyMode, setStudyMode] = useState<'flashcard' | 'list'>('flashcard');

  useEffect(() => {
    setDeckCards(generatedCards);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [generatedCards]);

  const filteredCards = useMemo(
    () =>
      activeSubject === 'all'
        ? deckCards
        : deckCards.filter((c) => c.subjectId === activeSubject),
    [activeSubject, deckCards]
  );

  const safeIndex = filteredCards.length > 0 ? Math.min(currentIndex, filteredCards.length - 1) : 0;
  const currentCard = filteredCards[safeIndex];
  const isMastered = currentCard ? masteredCards.includes(currentCard.id) : false;

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [activeSubject]);

  useEffect(() => {
    if (currentCard) {
      upsertActiveSaveSlot({
        subjectId: currentCard.subjectId as SubjectId,
        lessonTitleKm: currentCard.categoryKm,
        lessonTitleEn: currentCard.categoryEn,
        formulaIndex: safeIndex,
        portal: 'flashcards',
      });
    }
  }, [currentCard?.id, safeIndex]);

  const handleNext = () => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev < filteredCards.length - 1 ? prev + 1 : 0));
  };

  const handlePrev = () => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : Math.max(0, filteredCards.length - 1)));
  };

  const handleShuffle = () => {
    playSanctuaryChime('tick');
    setIsFlipped(false);
    const shuffled = [...deckCards].sort(() => Math.random() - 0.5);
    setDeckCards(shuffled);
    setCurrentIndex(0);
  };

  const handleMasteryClick = (mastered: boolean) => {
    if (!currentCard) return;
    playSanctuaryChime(mastered ? 'complete' : 'tick');
    if (mastered) {
      markCardMastered(currentCard.id);
    } else {
      markCardLearning(currentCard.id);
    }
    setTimeout(() => {
      handleNext();
    }, 220);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (filteredCards.length === 0) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.code === 'ArrowRight') {
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === '1') {
        handleMasteryClick(false);
      } else if (e.key === '2') {
        handleMasteryClick(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [safeIndex, filteredCards, isFlipped, currentCard]);

  const masteredCount = filteredCards.filter((c) => masteredCards.includes(c.id)).length;
  const progressPercent =
    filteredCards.length > 0 ? Math.round((masteredCount / filteredCards.length) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 md:py-8 space-y-6">
      {/* Stepped Mastery Ledger Crest */}
      <div className="ledger-card">
        <div className="ledger-header flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-khmer-heading font-bold">
              {t.flashcardsTitle}
            </h1>
            <p className="text-xs opacity-80 mt-0.5">
              {language === 'km'
                ? `${generatedCards.length} កាតពីមេរៀន «បានរៀនរួច» (${completedLessons.length})`
                : `${generatedCards.length} cards from ${completedLessons.length} studied lesson${
                    completedLessons.length === 1 ? '' : 's'
                  }`}
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/10 self-start sm:self-auto">
            <button
              onClick={() => setStudyMode('flashcard')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                studyMode === 'flashcard' ? 'bg-white text-[#1D1A3E] font-bold shadow-xs' : 'text-white/80'
              }`}
            >
              {language === 'km' ? 'កាតចងចាំ (Cards)' : 'Flashcards'}
            </button>
            <button
              onClick={() => setStudyMode('list')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                studyMode === 'list' ? 'bg-white text-[#1D1A3E] font-bold shadow-xs' : 'text-white/80'
              }`}
            >
              {language === 'km' ? 'តារាងសង្ខេប (List)' : 'All Cards'}
            </button>
          </div>
        </div>

        {/* Subject Filter Strip */}
        <div className="p-3 flex items-center gap-2 overflow-x-auto bg-[var(--bg-surface)]">
          <button
            onClick={() => setActiveSubject('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs whitespace-nowrap shrink-0 transition-all font-medium border ${
              activeSubject === 'all' ? 'theme-accent-bg text-white border-transparent shadow-xs' : 'theme-muted'
            }`}
          >
            {language === 'km' ? 'គ្រប់មុខវិជ្ជា' : 'All Subjects'} ({deckCards.length})
          </button>
          {subjectsData.map((subject) => {
            const isSelected = activeSubject === subject.id;
            const count = deckCards.filter((c) => c.subjectId === subject.id).length;
            return (
              <button
                key={subject.id}
                onClick={() => setActiveSubject(subject.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs whitespace-nowrap shrink-0 transition-all font-medium flex items-center gap-1.5 border ${
                  isSelected ? 'theme-accent-bg text-white border-transparent shadow-xs' : 'theme-muted'
                }`}
              >
                <span>{language === 'km' ? subject.nameKm : subject.nameEn}</span>
                <span className="opacity-70 text-[10px] tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredCards.length === 0 ? (
        <div className="ledger-card p-8 sm:p-12 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl theme-accent-soft theme-accent-text flex items-center justify-center mx-auto">
            <BookOpen className="w-7 h-7" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="text-lg font-khmer-heading font-bold">
              {generatedCards.length === 0
                ? language === 'km'
                  ? 'មិនទាន់មានមេរៀន «បានរៀនរួច» នៅឡើយទេ'
                  : 'No Completed Lessons Yet'
                : language === 'km'
                ? 'មិនមានកាតសម្រាប់មុខវិជ្ជានេះទេ'
                : 'No Cards in This Subject Yet'}
            </h2>
            <p className="text-xs sm:text-sm theme-text-muted">
              {generatedCards.length === 0
                ? language === 'km'
                  ? 'សូមគូស «បានរៀនរួច» លើមេរៀនក្នុង Study Tab ដើម្បីបង្កើតកាតចងចាំដោយស្វ័យប្រវត្តិ។'
                  : 'Mark lessons as Studied in the Study tab to automatically generate your flashcards.'
                : language === 'km'
                ? 'គូស «បានរៀនរួច» លើមេរៀនក្នុងមុខវិជ្ជានេះ ឬបង្ហាញគ្រប់មុខវិជ្ជា។'
                : 'Mark lessons as Studied in this subject or view all subjects.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {generatedCards.length > 0 && activeSubject !== 'all' && (
              <button
                type="button"
                onClick={() => setActiveSubject('all')}
                className="px-4 py-2.5 rounded-xl theme-muted border text-xs font-semibold"
              >
                {language === 'km' ? 'បង្ហាញគ្រប់មុខវិជ្ជា' : 'Show All Subjects'}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setBaciiTab('study');
                setCurrentPortal('bacii');
              }}
              className="px-5 py-2.5 rounded-xl theme-accent-bg text-white text-xs font-semibold inline-flex items-center gap-2 shadow-xs"
            >
              <BookOpen className="w-4 h-4" />
              <span>{language === 'km' ? 'ទៅកាន់ Study Tab' : 'Go to Study Tab'}</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Mastery Progress Row */}
          <div className="game-panel p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="w-10 h-10 rounded-xl theme-accent-soft theme-accent-text flex items-center justify-center">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold">
                    {language === 'km' ? 'កម្រិតចងចាំជាក់លាក់' : 'Mastery Progress'}
                  </span>
                  <span className="text-xs font-mono font-bold theme-accent-text tabular-nums">{progressPercent}%</span>
                </div>
                <div className="text-[11px] theme-text-muted mt-0.5 tabular-nums">
                  {masteredCount} {language === 'km' ? 'បានចងចាំ' : 'mastered'} · {filteredCards.length}{' '}
                  {language === 'km' ? 'កាតសរុប' : 'total'}
                </div>
              </div>
            </div>

            <div className="w-full sm:w-64 h-2 theme-muted rounded-full overflow-hidden">
              <div
                className="h-full theme-accent-bg rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <button
              onClick={handleShuffle}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs theme-muted border rounded-xl hover:border-[var(--accent-primary)] whitespace-nowrap self-end sm:self-auto"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{t.shuffle}</span>
            </button>
          </div>

          {studyMode === 'flashcard' && currentCard ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs theme-text-muted px-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold theme-accent-text">
                    <MathText text={language === 'km' ? currentCard.categoryKm : currentCard.categoryEn} />
                  </span>
                  {isMastered && (
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 inline" />
                      {t.knowWell}
                    </span>
                  )}
                </div>
                <div className="font-mono tabular-nums">
                  {t.cardProgress} {safeIndex + 1} {t.of} {filteredCards.length}
                </div>
              </div>

              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="cursor-pointer select-none group min-h-[300px] sm:min-h-[340px] w-full rounded-3xl p-6 sm:p-10 flex flex-col justify-between relative theme-surface border-2 border-[var(--border-cozy)] hover:border-[var(--accent-primary)] shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium tracking-wide uppercase theme-text-muted">
                    {isFlipped
                      ? language === 'km'
                        ? 'ចម្លើយ & ដំណោះស្រាយ'
                        : 'Answer & Solution'
                      : language === 'km'
                      ? 'សំណួរ / រូបមន្ត'
                      : 'Question / Formula'}
                  </span>
                  <div className="flex items-center gap-2 text-xs theme-text-muted">
                    <RotateCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
                    <span>{t.flipCard}</span>
                  </div>
                </div>

                <div className="my-auto py-6 text-center max-w-2xl mx-auto">
                  {!isFlipped ? (
                    <div className="space-y-4">
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-khmer-heading font-bold leading-relaxed">
                        <MathText text={language === 'km' ? currentCard.questionKm : currentCard.questionEn} />
                      </h3>
                      {currentCard.formulaOrHint && (
                        <div className="inline-block px-4 py-2 theme-accent-soft theme-accent-text rounded-xl text-sm border border-[var(--border-cozy)]">
                          <MathText text={currentCard.formulaOrHint} />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="text-xl sm:text-2xl md:text-3xl font-bold font-khmer-heading theme-accent-text leading-relaxed">
                        <MathText text={language === 'km' ? currentCard.answerKm : currentCard.answerEn} />
                      </div>
                      {currentCard.formulaOrHint && (
                        <p className="text-xs sm:text-sm theme-text-muted italic max-w-lg mx-auto">
                          <MathText text={currentCard.formulaOrHint} />
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px] theme-text-muted pt-4 border-t border-[var(--border-cozy)]">
                  <span className="hidden sm:inline">Space: Flip</span>
                  <span>← / → Next / Prev</span>
                  <span className="hidden sm:inline">1: Still Learning · 2: Mastered</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  onClick={handlePrev}
                  className="p-3 theme-surface border rounded-2xl hover:border-[var(--accent-primary)] transition-colors"
                  aria-label="Previous card"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3 flex-1 max-w-md mx-auto">
                  <button
                    onClick={() => handleMasteryClick(false)}
                    className="flex-1 py-3 px-4 rounded-2xl theme-accent-soft theme-accent-text font-medium text-xs sm:text-sm border border-[var(--border-cozy)] flex items-center justify-center gap-2"
                  >
                    <HelpCircle className="w-4 h-4 shrink-0" />
                    <span className="truncate">{t.stillLearning}</span>
                  </button>
                  <button
                    onClick={() => handleMasteryClick(true)}
                    className="flex-1 py-3 px-4 rounded-2xl bg-emerald-600 text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="truncate">{t.knowWell}</span>
                  </button>
                </div>

                <button
                  onClick={handleNext}
                  className="p-3 theme-surface border rounded-2xl hover:border-[var(--accent-primary)] transition-colors"
                  aria-label="Next card"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="ledger-card">
              <div className="ledger-rows">
                {filteredCards.map((card, i) => {
                  const isCardMastered = masteredCards.includes(card.id);
                  return (
                    <div key={card.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <span className="slot-badge border border-[var(--border-cozy)] theme-text-muted">
                          {i + 1}
                        </span>
                        <div className="min-w-0 space-y-1">
                          <span className="text-[11px] font-semibold theme-accent-text block">
                            <MathText text={language === 'km' ? card.categoryKm : card.categoryEn} />
                          </span>
                          <h4 className="font-khmer-heading font-semibold text-sm sm:text-base">
                            <MathText text={language === 'km' ? card.questionKm : card.questionEn} />
                          </h4>
                          <div className="text-xs sm:text-sm font-bold theme-accent-text">
                            <MathText text={language === 'km' ? card.answerKm : card.answerEn} />
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => (isCardMastered ? markCardLearning(card.id) : markCardMastered(card.id))}
                        className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl shrink-0 self-start sm:self-center font-semibold ${
                          isCardMastered ? 'bg-emerald-600 text-white' : 'theme-muted border'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{isCardMastered ? t.knowWell : t.stillLearning}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
