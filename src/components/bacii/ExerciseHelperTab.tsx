import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { subjectsData } from '../../data/curriculum';
import { ExerciseHelperEntry, ExamGraphSpec, SubjectId } from '../../types';
import { MathText, toPlainText } from '../MathText';
import { GraphRevealModal } from '../GraphRevealModal';
import { playSanctuaryChime } from '../../utils/sanctuaryEffects';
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

      playSanctuaryChime('complete');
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
      text: 'Given $f(x) = \\frac{x^2 - 2x}{x - 1}$, find its oblique asymptote, extrema, and draw its graph.',
    },
    {
      label: language === 'km' ? 'គីមី pH (Chem)' : 'pH Sample',
      hint: 'chemistry' as SubjectId,
      text: 'Calculate the $\\text{pH}$ of a $0.005\\;\\text{M}$ $\\text{H}_2\\text{SO}_4$ strong acid solution at $25^\\circ\\text{C}$.',
    },
    {
      label: language === 'km' ? 'រូបវិទ្យា RLC (Phys)' : 'Physics RLC Circuit',
      hint: 'physics' as SubjectId,
      text: 'An $RLC$ series circuit has $R = 30\\;\\Omega$, $L = 0.2\\;\\text{H}$, and $C = 50\\;\\mu\\text{F}$ connected to an AC voltage $u(t) = 120\\sqrt{2}\\cos(100\\pi t)$. Calculate the impedance $Z$, current $I$, and phase angle $\\varphi$.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Stepped Exercise Composer Ledger */}
        <form onSubmit={handleSolve} className="lg:col-span-6 ledger-card">
          <div className="ledger-header flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Lightbulb className="w-5 h-5" />
              <h2 className="text-base sm:text-lg font-khmer-heading font-bold">
                {language === 'km' ? 'ជំនួយលំហាត់ (Exercise Helper)' : 'Exercise Helper'}
              </h2>
            </div>

            <select
              value={subjectHint}
              onChange={(e) => setSubjectHint(e.target.value as SubjectId | 'auto')}
              className="bg-white/15 text-white border border-white/25 rounded-xl px-3 py-1.5 text-xs font-semibold focus:outline-none"
              aria-label="Subject Hint"
            >
              <option value="auto" className="text-slate-900">
                {language === 'km' ? 'ស្វ័យប្រវត្តិ (Auto)' : 'Auto-Detect'}
              </option>
              {subjectsData.map((sub) => (
                <option key={sub.id} value={sub.id} className="text-slate-900">
                  {toPlainText(language === 'km' ? sub.nameKm : sub.nameEn)}
                </option>
              ))}
            </select>
          </div>

          <div className="p-5 sm:p-6 space-y-4">
            <textarea
              value={exerciseText}
              onChange={(e) => setExerciseText(e.target.value)}
              rows={7}
              placeholder={
                language === 'km'
                  ? 'បិទភ្ជាប់ ឬវាយលំហាត់គណិត រូបវិទ្យា គីមី ជីវៈ ខ្មែរ ឬអង់គ្លេសនៅទីនេះ...'
                  : 'Paste any Math, Physics, Chemistry, Biology, Khmer, or English exercise...'
              }
              className="w-full theme-muted border rounded-2xl p-4 text-xs sm:text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] resize-y"
            />

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] theme-text-muted mr-1">
                {language === 'km' ? 'ឧទាហរណ៍៖' : 'Samples:'}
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
              <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-start gap-2">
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
                className="px-3.5 py-2.5 rounded-xl theme-muted border text-xs font-semibold flex items-center gap-1.5"
              >
                <Eraser className="w-3.5 h-3.5" />
                <span>{language === 'km' ? 'សម្អាត' : 'Clear'}</span>
              </button>

              <button
                type="submit"
                disabled={isSolving || !exerciseText.trim()}
                className="px-5 py-2.5 rounded-xl theme-accent-bg text-white text-xs sm:text-sm font-semibold flex items-center gap-2 disabled:opacity-50 shadow-sm"
              >
                {isSolving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{language === 'km' ? 'កំពុងដោះស្រាយ...' : 'Solving...'}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{language === 'km' ? 'ដោះស្រាយភ្លាមៗ' : 'Solve Now'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Right: Stepped Solution Ledger + Numbered History Slots */}
        <div className="lg:col-span-6 space-y-5">
          {currentSolution ? (
            <div className="ledger-card">
              <div className="ledger-header flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <h3 className="font-khmer-heading font-bold text-sm sm:text-base truncate">
                    <MathText
                      text={
                        language === 'km'
                          ? currentSolution.detectedTopicKm
                          : currentSolution.detectedTopicEn
                      }
                    />
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {currentSolution.graphSpec && (
                    <button
                      type="button"
                      onClick={() => setGraphModalSpec(currentSolution.graphSpec!)}
                      className="px-3 py-1 rounded-lg bg-white text-[#1D1A3E] text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <LineChart className="w-3.5 h-3.5" />
                      <span>{language === 'km' ? 'បង្ហាញក្រាប' : 'Graph'}</span>
                    </button>
                  )}
                  <span className="text-[11px] font-mono opacity-80 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(currentSolution.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>

              <div className="ledger-rows">
                {/* Pasted Prompt Echo */}
                <div className="p-4 sm:p-5 bg-[var(--bg-muted)]/40 text-xs sm:text-sm leading-relaxed">
                  <span className="font-semibold block mb-1 text-[10px] uppercase tracking-wider theme-text-muted">
                    {language === 'km' ? 'ប្រធានលំហាត់' : 'Exercise Prompt'}
                  </span>
                  <MathText text={currentSolution.exerciseText} />
                </div>

                {/* Essential Hairline Steps */}
                {(language === 'km'
                  ? currentSolution.essentialStepsKm
                  : currentSolution.essentialStepsEn
                ).map((step, idx) => (
                  <div key={idx} className="p-4 sm:px-5 flex items-start gap-3 text-xs sm:text-sm leading-relaxed">
                    <span className="slot-badge w-6 h-6 text-[11px] theme-accent-bg text-white mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1 overflow-x-auto">
                      <MathText text={step} />
                    </div>
                  </div>
                ))}

                {/* Final Answer Crest Row */}
                <div className="p-4 sm:p-5 bg-emerald-50 dark:bg-emerald-950/45 space-y-1">
                  <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{language === 'km' ? 'ចម្លើយចុងក្រោយ៖' : 'Final Answer'}</span>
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
            </div>
          ) : (
            <div className="ledger-card p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl theme-accent-soft theme-accent-text flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-khmer-heading font-bold text-base">
                {language === 'km' ? 'រង់ចាំលំហាត់របស់ប្អូន' : 'Ready to Solve Any Exercise'}
              </h3>
              <p className="text-xs theme-text-muted max-w-sm mx-auto leading-relaxed">
                {language === 'km'
                  ? 'បិទភ្ជាប់លំហាត់នៅខាងឆ្វេង ដើម្បីទទួលបានជំហាន KaTeX ខ្លីៗ និងចម្លើយចុងក្រោយ។'
                  : 'Paste any exercise on the left to get structured KaTeX steps and the final answer.'}
              </p>
            </div>
          )}

          {/* Saved History Ledger */}
          {exerciseHelperItems.length > 0 && (
            <div className="ledger-card">
              <div className="px-5 py-3 border-b border-[var(--border-cozy)] flex items-center justify-between theme-muted">
                <h4 className="font-khmer-heading font-bold text-xs sm:text-sm">
                  {language === 'km'
                    ? `ប្រវត្តិជំនួយលំហាត់ (${exerciseHelperItems.length})`
                    : `Solved History (${exerciseHelperItems.length})`}
                </h4>
                <button
                  onClick={() => {
                    void clearExerciseHelperHistory();
                    setCurrentSolution(null);
                  }}
                  className="text-[11px] theme-text-muted hover:text-rose-500 transition-colors font-semibold"
                >
                  {language === 'km' ? 'លុបទាំងអស់' : 'Clear All'}
                </button>
              </div>

              <div className="ledger-rows max-h-64 overflow-y-auto">
                {exerciseHelperItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`px-4 py-3 flex items-start justify-between gap-2 transition-colors ${
                      currentSolution?.id === item.id ? 'theme-accent-soft' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setCurrentSolution(item)}
                      className="text-left min-w-0 flex-1 flex items-start gap-2.5"
                    >
                      <span className="slot-badge w-6 h-6 text-[10px] border border-[var(--border-cozy)] theme-text-muted mt-0.5">
                        {idx + 1}
                      </span>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-bold theme-accent-text">
                            <MathText
                              text={language === 'km' ? item.detectedTopicKm : item.detectedTopicEn}
                            />
                          </span>
                          {item.graphSpec && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 rounded-md theme-surface border theme-accent-text font-semibold">
                              <LineChart className="w-3 h-3" />
                              <span>{language === 'km' ? 'ក្រាប' : 'Graph'}</span>
                            </span>
                          )}
                        </div>
                        <div className="text-xs line-clamp-2 theme-text-muted leading-snug">
                          <MathText text={item.exerciseText} />
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteHistoryItem(item.id)}
                      className="p-1.5 rounded-lg theme-surface border theme-text-muted hover:text-rose-500 shrink-0"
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
