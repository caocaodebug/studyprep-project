import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { MathText, toPlainText } from './MathText';
import { SubjectId } from '../types';
import {
  Compass,
  X,
  Search,
  Copy,
  Check,
  ArrowRight,
  Bookmark,
  Atom,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

interface CoreConstantItem {
  id: string;
  subjectId: SubjectId;
  titleKm: string;
  titleEn: string;
  formula: string;
  noteKm: string;
  noteEn: string;
}

const CORE_CONSTANTS: CoreConstantItem[] = [
  {
    id: 'c-math-euler',
    subjectId: 'math',
    titleKm: 'រូបមន្តអឺឡែរ & ចំនួនកុំផ្លិច',
    titleEn: "Euler & De Moivre's Theorem",
    formula: '$z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}, \\quad z^n = r^n(\\cos n\\theta + i\\sin n\\theta)$',
    noteKm: 'ប្រើសម្រាប់គណនាស្វ័យគុណ និងឫសទី $n$ នៃចំនួនកុំផ្លិច',
    noteEn: 'Powers and $n$-th roots of complex numbers',
  },
  {
    id: 'c-math-lim',
    subjectId: 'math',
    titleKm: 'លីមីតសំខាន់ៗ ($e$, $\\ln$, $\\sin$)',
    titleEn: 'Essential Calculus Limits',
    formula: '$\\lim_{x\\to 0}\\frac{e^x-1}{x}=1, \\quad \\lim_{x\\to 0}\\frac{\\ln(1+x)}{x}=1, \\quad \\lim_{x\\to 0}\\frac{\\sin x}{x}=1$',
    noteKm: 'ករណីមិនកំណត់ $\\frac{0}{0}$ ក្នុងការប្រឡងបាក់ឌុប',
    noteEn: 'Indeterminate form $\\frac{0}{0}$ shortcuts',
  },
  {
    id: 'c-math-int',
    subjectId: 'math',
    titleKm: 'អាំងតេក្រាលដោយផ្នែក',
    titleEn: 'Integration by Parts',
    formula: '$\\int u\\,dv = uv - \\int v\\,du$',
    noteKm: 'លំដាប់ជ្រើសរើស $u$៖ $\\text{LIATE}$ ($\\ln$, Inverse, Algebraic, Trig, Exp)',
    noteEn: 'Choose $u$ via $\\text{LIATE}$ priority',
  },
  {
    id: 'c-phys-thermo',
    subjectId: 'physics',
    titleKm: 'ថេរឧស្ម័នបរិសុទ្ធ & បុលស្មាន់',
    titleEn: 'Ideal Gas & Boltzmann Constants',
    formula: '$R = 8.31\\;\\text{J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}, \\quad k_B = 1.38 \\times 10^{-23}\\;\\text{J/K}, \\quad N_A = 6.02 \\times 10^{23}\\;\\text{mol}^{-1}$',
    noteKm: 'សមីការភាពឧស្ម័នបរិសុទ្ធ៖ $PV = nRT$',
    noteEn: 'Ideal gas law: $PV = nRT$',
  },
  {
    id: 'c-phys-rlc',
    subjectId: 'physics',
    titleKm: 'អាំប៉េដង់ & រេសូណង់សៀគ្វី $RLC$',
    titleEn: 'AC $RLC$ Impedance & Resonance',
    formula: '$Z = \\sqrt{R^2 + (Z_L - Z_C)^2}, \\quad \\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad \\tan\\varphi = \\frac{Z_L - Z_C}{R}$',
    noteKm: 'នៅរេសូណង់៖ $Z_L = Z_C \\implies Z = R,\\; \\varphi = 0$',
    noteEn: 'At resonance: $Z_L = Z_C \\implies Z = R,\\; \\varphi = 0$',
  },
  {
    id: 'c-chem-ph',
    subjectId: 'chemistry',
    titleKm: 'ទំនាក់ទំនង $\\text{pH}$ និងផលគុណអ៊ីយ៉ុងទឹក',
    titleEn: 'Acid-Base & Water Autoionization ($25^\\circ\\text{C}$)',
    formula: '$K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] = 10^{-14}, \\quad \\text{pH} + \\text{pOH} = 14, \\quad \\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{A}^-]}{[\\text{HA}]}$',
    noteKm: 'អាស៊ីតខ្លាំងម៉ូណូប្រូទិក៖ $\\text{pH} = -\\log C_a$',
    noteEn: 'Strong monoprotic acid: $\\text{pH} = -\\log C_a$',
  },
  {
    id: 'c-bio-dna',
    subjectId: 'biology',
    titleKm: 'ច្បាប់សាកាហ្វ & កូដុងចាប់ផ្តើម/បញ្ចប់',
    titleEn: "Chargaff's Rules & mRNA Codons",
    formula: '$A = T, \\quad G = C, \\quad A + G = T + C, \\quad \\text{Start: } \\text{AUG}, \\quad \\text{Stop: } \\text{UAA, UAG, UGA}$',
    noteKm: 'ចំនួនសម្ព័ន្ធអ៊ីដ្រូសែន៖ $H = 2A + 3G$',
    noteEn: 'Total hydrogen bonds: $H = 2A + 3G$',
  },
];

export const FormulaPocketCompass: React.FC<Props> = ({ isOpen, onClose }) => {
  const {
    language,
    personalFormulas,
    setSelectedSubjectId,
    setFocusedLessonId,
    setBaciiTab,
    setCurrentPortal,
  } = useApp();

  const [tab, setTab] = useState<'core' | 'personal'>('core');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredCore = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CORE_CONSTANTS;
    return CORE_CONSTANTS.filter(
      (c) =>
        c.titleKm.toLowerCase().includes(q) ||
        c.titleEn.toLowerCase().includes(q) ||
        c.formula.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredPersonal = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return personalFormulas;
    return personalFormulas.filter(
      (pf) =>
        pf.nameKm.toLowerCase().includes(q) ||
        pf.nameEn.toLowerCase().includes(q) ||
        pf.latexExpression.toLowerCase().includes(q)
    );
  }, [personalFormulas, query]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1400);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={language === 'km' ? 'ត្រីវិស័យរូបមន្តរហ័ស' : 'Pocket Formula Compass'}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg h-full theme-surface border-l border-[var(--border-cozy)] shadow-2xl flex flex-col overflow-hidden game-pop-in"
      >
        {/* High-contrast Ledger Header */}
        <div className="ledger-header flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-khmer-heading font-bold text-sm sm:text-base truncate">
                {language === 'km' ? 'ត្រីវិស័យរូបមន្ត & ថេររហ័ស' : 'Pocket Formula & Constants Compass'}
              </h2>
              <p className="text-[11px] opacity-80 truncate">
                {language === 'km'
                  ? 'KaTeX ស្នូលថ្នាក់ទី១២ · រូបមន្តផ្ទាល់ខ្លួន'
                  : 'Grade 12 STEM constants & personal vault'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors shrink-0"
            aria-label="Close Formula Compass"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Tabs & Search */}
        <div className="p-4 border-b border-[var(--border-cozy)] space-y-3 shrink-0">
          <div className="grid grid-cols-2 gap-1.5 p-1 theme-muted border rounded-xl">
            <button
              type="button"
              onClick={() => setTab('core')}
              className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                tab === 'core' ? 'theme-surface border shadow-xs theme-accent-text' : 'theme-text-muted'
              }`}
            >
              <Atom className="w-3.5 h-3.5" />
              <span>{language === 'km' ? 'ថេរ & រូបមន្តស្នូល' : 'Core Constants'}</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('personal')}
              className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                tab === 'personal' ? 'theme-surface border shadow-xs theme-accent-text' : 'theme-text-muted'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>
                {language === 'km'
                  ? `រូបមន្តផ្ទាល់ខ្លួន (${personalFormulas.length})`
                  : `Personal (${personalFormulas.length})`}
              </span>
            </button>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 theme-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                language === 'km' ? 'ស្វែងរករូបមន្ត ឬថេរ...' : 'Search formula, symbol, or constant...'
              }
              className="w-full theme-muted border rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[var(--accent-primary)]"
            />
          </div>
        </div>

        {/* Hairline Scrollable Ledger Body */}
        <div className="flex-1 overflow-y-auto divide-y divide-[var(--border-cozy)]">
          {tab === 'core' ? (
            filteredCore.length === 0 ? (
              <div className="p-10 text-center text-xs theme-text-muted">
                {language === 'km' ? 'រកមិនឃើញរូបមន្តនេះទេ។' : 'No matching constants found.'}
              </div>
            ) : (
              filteredCore.map((item) => (
                <div key={item.id} className="p-4 sm:p-5 space-y-2.5 hover:bg-[var(--accent-soft)]/35 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider theme-accent-text font-bold block">
                        {item.subjectId}
                      </span>
                      <h3 className="font-khmer-heading font-bold text-xs sm:text-sm">
                        <MathText text={language === 'km' ? item.titleKm : item.titleEn} />
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.formula)}
                      className="p-1.5 rounded-lg theme-muted border theme-text-muted hover:text-[var(--accent-primary)] shrink-0"
                      title={language === 'km' ? 'ចម្លង LaTeX' : 'Copy LaTeX'}
                    >
                      {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <div className="theme-muted border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm overflow-x-auto">
                    <MathText text={item.formula} />
                  </div>

                  <p className="text-[11px] theme-text-muted leading-relaxed">
                    <MathText text={language === 'km' ? item.noteKm : item.noteEn} />
                  </p>
                </div>
              ))
            )
          ) : filteredPersonal.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="text-xs theme-text-muted">
                {language === 'km'
                  ? 'មិនទាន់មានរូបមន្តផ្ទាល់ខ្លួនទេ។ អ្នកអាចបន្ថែមក្នុងផ្ទាំង Study Tab។'
                  : 'No personal formulas saved yet. Add formulas inside any Study lesson.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setBaciiTab('study');
                  setCurrentPortal('bacii');
                  onClose();
                }}
                className="px-4 py-2 rounded-xl theme-accent-bg text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <span>{language === 'km' ? 'ទៅកាន់ Study Tab' : 'Open Study Tab'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            filteredPersonal.map((pf) => (
              <div key={pf.id} className="p-4 sm:p-5 space-y-2.5 hover:bg-[var(--accent-soft)]/35 transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-wider theme-accent-text font-bold block">
                      {pf.subjectId}
                    </span>
                    <h3 className="font-khmer-heading font-bold text-xs sm:text-sm">
                      <MathText text={language === 'km' ? pf.nameKm : pf.nameEn} />
                    </h3>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(pf.id, pf.latexExpression)}
                      className="p-1.5 rounded-lg theme-muted border theme-text-muted hover:text-[var(--accent-primary)]"
                      title={toPlainText(language === 'km' ? 'ចម្លង LaTeX' : 'Copy LaTeX')}
                    >
                      {copiedId === pf.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSubjectId(pf.subjectId);
                        setFocusedLessonId(pf.lessonId);
                        setBaciiTab('study');
                        setCurrentPortal('bacii');
                        onClose();
                      }}
                      className="px-2.5 py-1.5 rounded-lg theme-accent-soft theme-accent-text text-[11px] font-semibold flex items-center gap-1"
                    >
                      <span>{language === 'km' ? 'បើក' : 'Open'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <div className="theme-muted border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm overflow-x-auto">
                  <MathText text={pf.latexExpression} />
                </div>

                {(pf.meaningKm || pf.meaningEn) && (
                  <p className="text-[11px] theme-text-muted leading-relaxed">
                    <MathText text={language === 'km' ? pf.meaningKm : pf.meaningEn} />
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
};
