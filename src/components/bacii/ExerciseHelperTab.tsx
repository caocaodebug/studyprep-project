import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { subjectsData } from '../../data/curriculum';
import { ExerciseHelperEntry, ExamGraphSpec, SubjectId } from '../../types';
import { MathText } from '../MathText';
import { GraphRevealModal } from '../GraphRevealModal';
import {
  Sparkles,
  Send,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Trash2,
  Clock,
  Lightbulb,
  Eraser,
  LineChart,
} from 'lucide-react';

export const ExerciseHelperTab: React.FC = () => {
  const {
    language,
    exerciseHelperItems,
    saveToExerciseHelper,
    deleteExerciseHelperItem,
    clearExerciseHelperHistory,
  } = useApp();

  const [exerciseText, setExerciseText] = useState('');
  const [subjectHint, setSubjectHint] = useState<SubjectId | 'auto'>('auto');
  const [isSolving, setIsSolving] = useState(false);
  const [solveError, setSolveError] = useState<string | null>(null);
  const [currentSolution, setCurrentSolution] = useState<ExerciseHelperEntry | null>(
    () => exerciseHelperItems[0] || null
  );
  const [graphModalSpec, setGraphModalSpec] = useState<ExamGraphSpec | null>(null);

  const handleSolve = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = exerciseText.trim();
    if (!cleaned || isSolving) return;

    setIsSolving(true);
    setSolveError(null);

    try {
      const resp = await fetch('/api/ai/exercise-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          exerciseText: cleaned,
          subjectHint,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Could not solve exercise.');
      }

      const entry = await saveToExerciseHelper({
        exerciseText: cleaned,
        subjectHint,
        detectedTopicKm: data.detectedTopicKm || 'ប្រធានបទទូទៅ',
        detectedTopicEn: data.detectedTopicEn || 'General Topic',
        essentialStepsKm: Array.isArray(data.essentialStepsKm) ? data.essentialStepsKm : [],
        essentialStepsEn: Array.isArray(data.essentialStepsEn) ? data.essentialStepsEn : [],
        finalAnswerKm: data.finalAnswerKm || '',
        finalAnswerEn: data.finalAnswerEn || '',
        ...(data.graphSpec ? { graphSpec: data.graphSpec } : {}),
      });

      setCurrentSolution(entry);
    } catch (err) {
      setSolveError(err instanceof Error ? err.message : 'Failed to solve exercise.');
    } finally {
      setIsSolving(false);
    }
  };

  const handleDeleteHistoryItem = (id: string) => {
    void deleteExerciseHelperItem(id);
    if (currentSolution?.id === id) {
      setCurrentSolution(null);
    }
  };

  const quickExamples = [
    {
      label: language === 'km' ? 'លីមីត & ក្រាប (Math)' : 'Function & Graph',
      hint: 'math' as SubjectId,
      text: 'Given f(x) = (x^2 - 2x) / (x - 1), find its oblique asymptote, extrema, and draw its graph.',
    },
    {
      label: language === 'km' ? 'គីមី pH (Chem)' : 'pH Sample',
      hint: 'chemistry' as SubjectId,
      text: 'Calculate the pH of a 0.005 M H2SO4 strong acid solution at 25°C.',
    },
    {
      label: language === 'km' ? 'រូបវិទ្យា RLC (Phys)' : 'Physics RLC Circuit',
      hint: 'physics' as SubjectId,
      text: 'An RLC series circuit has R = 30 ohm, L = 0.2 H, and C = 50 microfarad connected to an AC voltage u(t) = 120*sqrt(2)*cos(100*pi*t). Calculate the impedance Z, the current intensity I, and the phase angle phi.',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="theme-surface border cozy-card p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lofty-elevation">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold theme-accent-text theme-accent-soft px-3.5 py-1 rounded-full">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>
              {language === 'km'
                ? 'ដំណោះស្រាយខ្លី ច្បាស់ ចំគោលដៅ'
                : 'Direct Essential Steps & Final Answer'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-khmer-heading font-bold">
            {language === 'km'
              ? 'ជំនួយលំហាត់ពីគ្រប់ប្រភព (Exercise Helper)'
              : 'Exercise Helper — Paste Any Exercise'}
          </h2>
        </div>
      </div>

      {/* Main Split Grid: Input Composer + Solution / Recent Solved */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Input Form */}
        <form
          onSubmit={handleSolve}
          className="lg:col-span-6 theme-surface border cozy-card p-6 space-y-4 lofty-elevation"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-sm font-khmer-heading font-bold">
              {language === 'km' ? 'បញ្ចូលលំហាត់នៅទីនេះ' : 'Type or Paste Your Exercise'}
            </label>

            <select
              value={subjectHint}
              onChange={(e) => setSubjectHint(e.target.value as SubjectId | 'auto')}
              className="theme-muted border rounded-xl px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
              aria-label="Subject Hint"
            >
              <option value="auto">
                {language === 'km' ? 'ស្វ័យប្រវត្តិ (Auto-Detect)' : 'Auto-Detect Subject'}
              </option>
              {subjectsData.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {language === 'km' ? sub.nameKm : sub.nameEn}
                </option>
              ))}
            </select>
          </div>

          <textarea
            value={exerciseText}
            onChange={(e) => setExerciseText(e.target.value)}
            rows={7}
            placeholder={
              language === 'km'
                ? 'ឧទាហរណ៍៖ គណនា lim (x->0) (e^(2x) - 1)/(3x) ឬ បិទភ្ជាប់លំហាត់រូបវិទ្យា គីមី ជីវៈ...'
                : 'Example: Solve z^2 - 4z + 13 = 0, or paste any Physics, Chemistry, Biology, or English exercise...'
            }
            className="w-full theme-muted border rounded-2xl p-4 text-xs sm:text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] resize-y"
          />

          {/* Quick sample starters */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] theme-text-muted mr-1">
              {language === 'km' ? 'សាកល្បង៖' : 'Try sample:'}
            </span>
            {quickExamples.map((sample, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setExerciseText(sample.text);
                  setSubjectHint(sample.hint);
                }}
                className="text-[11px] px-2.5 py-1 rounded-xl theme-muted border hover:border-[var(--accent-primary)] transition-colors"
              >
                {sample.label}
              </button>
            ))}
          </div>

          {solveError && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{solveError}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setExerciseText('');
                setSolveError(null);
              }}
              className="px-3.5 py-2.5 rounded-2xl theme-muted border text-xs font-semibold flex items-center gap-1.5 hover:opacity-90"
            >
              <Eraser className="w-3.5 h-3.5" />
              <span>{language === 'km' ? 'សម្អាត' : 'Clear'}</span>
            </button>

            <button
              type="submit"
              disabled={isSolving || !exerciseText.trim()}
              className="px-5 py-2.5 rounded-2xl theme-accent-bg text-white text-xs sm:text-sm font-semibold flex items-center gap-2 disabled:opacity-50 shadow-sm"
            >
              {isSolving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{language === 'km' ? 'កំពុងដោះស្រាយខ្លីៗ...' : 'Solving Quickly...'}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{language === 'km' ? 'ដោះស្រាយភ្លាមៗ' : 'Solve Now'}</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Right: Active Concise Solution Display */}
        <div className="lg:col-span-6 space-y-5">
          {currentSolution ? (
            <div className="theme-surface border cozy-card p-6 space-y-5 lofty-elevation">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold theme-accent-text theme-accent-soft px-3 py-1 rounded-full">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    <MathText
                      text={
                        language === 'km'
                          ? currentSolution.detectedTopicKm
                          : currentSolution.detectedTopicEn
                      }
                    />
                  </span>
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {currentSolution.graphSpec && (
                    <button
                      type="button"
                      onClick={() => setGraphModalSpec(currentSolution.graphSpec!)}
                      className="px-3 py-1.5 rounded-xl theme-accent-bg text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs hover:opacity-95"
                    >
                      <LineChart className="w-3.5 h-3.5" />
                      <span>{language === 'km' ? 'បង្ហាញក្រាប (Reveal Graph)' : 'Reveal Graph'}</span>
                    </button>
                  )}
                  <span className="text-[11px] font-mono theme-text-muted flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(currentSolution.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>

              {/* Pasted Exercise Echo */}
              <div className="theme-muted border rounded-2xl p-3.5 text-xs theme-text-muted leading-relaxed">
                <span className="font-semibold block mb-1 text-[11px] uppercase tracking-wider opacity-75">
                  {language === 'km' ? 'ប្រធានលំហាត់៖' : 'Exercise:'}
                </span>
                <MathText text={currentSolution.exerciseText} />
              </div>

              {/* Essential Steps (Very Short & Straightforward) */}
              <div className="space-y-2.5">
                <h3 className="font-khmer-heading font-bold text-sm">
                  {language === 'km' ? 'ជំហានដោះស្រាយសំខាន់ៗ៖' : 'Essential Steps:'}
                </h3>
                <ol className="space-y-2">
                  {(language === 'km'
                    ? currentSolution.essentialStepsKm
                    : currentSolution.essentialStepsEn
                  ).map((step, idx) => (
                    <li
                      key={idx}
                      className="bubble-callout p-3.5 text-xs sm:text-sm flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="w-5 h-5 rounded-full theme-accent-bg text-white text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div className="min-w-0 flex-1 overflow-x-auto">
                        <MathText text={step} />
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Clear Final Answer Box */}
              <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 p-4 space-y-1">
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{language === 'km' ? 'ចម្លើយចុងក្រោយ៖' : 'Final Answer:'}</span>
                </div>
                <div className="text-sm sm:text-base font-semibold text-emerald-900 dark:text-emerald-100 overflow-x-auto">
                  <MathText
                    text={
                      language === 'km'
                        ? currentSolution.finalAnswerKm
                        : currentSolution.finalAnswerEn
                    }
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="theme-surface border cozy-card p-8 text-center space-y-3 lofty-elevation">
              <div className="w-14 h-14 rounded-3xl theme-accent-soft theme-accent-text flex items-center justify-center mx-auto">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="font-khmer-heading font-bold text-base">
                {language === 'km'
                  ? 'រង់ចាំលំហាត់របស់ប្អូន'
                  : 'Ready to Solve Any Exercise'}
              </h3>
              <p className="text-xs theme-text-muted max-w-sm mx-auto leading-relaxed">
                {language === 'km'
                  ? 'បិទភ្ជាប់លំហាត់នៅខាងឆ្វេង ដើម្បីទទួលបានជំហានសង្ខេបខ្លីៗ និងចម្លើយចុងក្រោយភ្លាមៗ។'
                  : 'Paste any exercise on the left to get ultra-short essential steps and the clear final answer.'}
              </p>
            </div>
          )}

          {/* Independent Helper History */}
          {exerciseHelperItems.length > 0 && (
            <div className="theme-surface border cozy-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-khmer-heading font-bold text-xs sm:text-sm">
                  {language === 'km'
                    ? `ប្រវត្តិជំនួយលំហាត់ថ្មីៗ (${exerciseHelperItems.length})`
                    : `Saved & Solved Exercises (${exerciseHelperItems.length})`}
                </h4>
                <button
                  onClick={() => {
                    void clearExerciseHelperHistory();
                    setCurrentSolution(null);
                  }}
                  className="text-[11px] theme-text-muted hover:text-rose-500 transition-colors"
                >
                  {language === 'km' ? 'លុបទាំងអស់' : 'Clear All'}
                </button>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {exerciseHelperItems.map((item) => (
                  <div
                    key={item.id}
                    className={`p-3 rounded-2xl border flex items-start justify-between gap-2 transition-colors ${
                      currentSolution?.id === item.id
                        ? 'border-[var(--accent-primary)] theme-accent-soft'
                        : 'theme-muted'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setCurrentSolution(item)}
                      className="text-left min-w-0 flex-1 space-y-0.5"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-bold theme-accent-text">
                          <MathText
                            text={language === 'km' ? item.detectedTopicKm : item.detectedTopicEn}
                          />
                        </span>
                        {item.graphSpec && (
                          <span
                            className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 rounded-md theme-accent-soft theme-accent-text font-semibold shrink-0"
                            title={language === 'km' ? 'មានក្រាប' : 'Graph available'}
                          >
                            <LineChart className="w-3 h-3" />
                            <span>{language === 'km' ? 'ក្រាប' : 'Graph'}</span>
                          </span>
                        )}
                        {item.sourceLessonTitle && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full theme-surface border theme-text-muted max-w-[180px] overflow-x-auto">
                            <MathText text={item.sourceLessonTitle} />
                          </span>
                        )}
                      </div>
                      <div className="text-xs line-clamp-2 theme-text-muted leading-snug">
                        <MathText text={item.exerciseText} />
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteHistoryItem(item.id)}
                      className="p-1.5 rounded-xl theme-surface border theme-text-muted hover:text-rose-500 shrink-0"
                      aria-label="Delete helper history item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {graphModalSpec && (
        <GraphRevealModal
          spec={graphModalSpec}
          language={language}
          onClose={() => setGraphModalSpec(null)}
        />
      )}
    </div>
  );
};
