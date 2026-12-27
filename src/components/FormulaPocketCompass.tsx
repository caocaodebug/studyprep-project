import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { MathText, toPlainText } from './MathText';
import { SubjectId } from '../types';
import { playSanctuaryChime } from '../utils/sanctuaryEffects';
import {
  Compass,
  X,
  Search,
  Copy,
  Check,
  ArrowUpRight,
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
        c.formula.toLowerCase().includes(q) ||
        c.subjectId.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredPersonal = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return personalFormulas;
    return personalFormulas.filter(
      (pf) =>
        pf.nameKm.toLowerCase().includes(q) ||
        pf.nameEn.toLowerCase().includes(q) ||
        pf.latexExpression.toLowerCase().includes(q) ||
        pf.subjectId.toLowerCase().includes(q)
    );
  }, [personalFormulas, query]);

  const handleCopy = (id: string, text: string) => {
    playSanctuaryChime('tick');
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1400);
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="drawer-veil" onClick={onClose} aria-hidden="true" />
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="compass-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-head">
          <div className="row gap-2 min-w-0">
            <span className="icon-circle shrink-0">
              <Compass className="w-4 h-4 text-[var(--accent-text)]" />
            </span>
            <div className="min-w-0">
              <span className="eyebrow mb-1">
                {language === 'km' ? 'KaTeX · ថ្នាក់ទី១២' : 'KaTeX · Grade 12'}
              </span>
              <h2 id="compass-title" className="text-base font-khmer-heading font-bold truncate">
                {language === 'km' ? 'ត្រីវិស័យរូបមន្ត & ថេររហ័ស' : 'Formula & Constants Compass'}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="btn-icon shrink-0"
            aria-label={language === 'km' ? 'បិទត្រីវិស័យរូបមន្ត' : 'Close Formula Compass'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="drawer-body">
          <div className="col gap-2">
            {/* Search field */}
            <div className="relative">
              <input
                type="text"
                className="field text-xs"
                style={{ paddingLeft: 38 }}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  language === 'km' ? 'ស្វែងរករូបមន្ត ឬថេរ...' : 'Search formula, symbol, or constant...'
                }
                aria-label={language === 'km' ? 'ស្វែងរករូបមន្ត' : 'Search formula'}
              />
              <Search className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Segmented Mode Tabs */}
            <div className="seg w-full" role="tablist" aria-label="Compass tabs">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'core'}
                onClick={() => {
                  playSanctuaryChime('tab');
                  setTab('core');
                }}
                className={`flex-1 flex items-center justify-center gap-1.5 ${tab === 'core' ? 'active' : ''}`}
              >
                <Atom className="w-3.5 h-3.5" />
                <span>
                  {language === 'km' ? `ថេរស្នូល (${CORE_CONSTANTS.length})` : `Core (${CORE_CONSTANTS.length})`}
                </span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'personal'}
                onClick={() => {
                  playSanctuaryChime('tab');
                  setTab('personal');
                }}
                className={`flex-1 flex items-center justify-center gap-1.5 ${tab === 'personal' ? 'active' : ''}`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>
                  {language === 'km'
                    ? `ផ្ទាល់ខ្លួន (${personalFormulas.length})`
                    : `Personal (${personalFormulas.length})`}
                </span>
              </button>
            </div>

            {/* Core Constants List */}
            {tab === 'core' && (
              filteredCore.length === 0 ? (
                <div className="empty-state">
                  <Compass className="w-8 h-8 text-[var(--muted)]" />
                  <p className="muted small">
                    {language === 'km' ? 'រកមិនឃើញរូបមន្តនេះទេ។' : 'No matching constants found.'}
                  </p>
                </div>
              ) : (
                filteredCore.map((item) => (
                  <div key={item.id} className="compass-item">
                    <div className="row between items-start">
                      <div className="min-w-0">
                        <span className="chip coral uppercase font-mono text-[10px] mb-1">
                          {item.subjectId}
                        </span>
                        <h3 className="font-khmer-heading font-bold text-xs sm:text-sm leading-snug">
                          <MathText text={language === 'km' ? item.titleKm : item.titleEn} />
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, item.formula)}
                        className="btn-icon shrink-0"
                        style={{ width: 34, height: 34, minWidth: 34 }}
                        title={toPlainText(language === 'km' ? 'ចម្លង LaTeX' : 'Copy LaTeX')}
                        aria-label={toPlainText(language === 'km' ? 'ចម្លង LaTeX' : 'Copy LaTeX')}
                      >
                        {copiedId === item.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    <div className="formula-stage text-xs sm:text-sm" style={{ padding: '12px 14px' }}>
                      <MathText text={item.formula} />
                    </div>

                    <p className="tiny muted leading-relaxed">
                      <MathText text={language === 'km' ? item.noteKm : item.noteEn} />
                    </p>
                  </div>
                ))
              )
            )}

            {/* Personal Formulas List */}
            {tab === 'personal' && (
              filteredPersonal.length === 0 ? (
                <div className="empty-state">
                  <Bookmark className="w-8 h-8 text-[var(--muted)]" />
                  <p className="muted small">
                    {language === 'km'
                      ? 'មិនទាន់មានរូបមន្តផ្ទាល់ខ្លួនទេ។ អ្នកអាចបន្ថែមក្នុងផ្ទាំង Lesson Reader។'
                      : 'No personal formulas saved yet. Add formulas inside any Study lesson.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBaciiTab('study');
                      setCurrentPortal('bacii');
                      onClose();
                    }}
                    className="btn btn-primary btn-sm"
                  >
                    <span>{language === 'km' ? 'ទៅកាន់មេរៀន' : 'Open Lessons'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                filteredPersonal.map((pf) => (
                  <div key={pf.id} className="compass-item personal">
                    <div className="row between items-start">
                      <div className="min-w-0">
                        <span className="chip coral uppercase font-mono text-[10px] mb-1">
                          {pf.subjectId}
                        </span>
                        <h3 className="font-khmer-heading font-bold text-xs sm:text-sm leading-snug">
                          <MathText text={language === 'km' ? pf.nameKm : pf.nameEn} />
                        </h3>
                      </div>
                    </div>

                    <div className="formula-stage text-xs sm:text-sm" style={{ padding: '12px 14px' }}>
                      <MathText text={pf.latexExpression} />
                    </div>

                    {(pf.meaningKm || pf.meaningEn) && (
                      <p className="tiny muted leading-relaxed">
                        <MathText text={language === 'km' ? pf.meaningKm : pf.meaningEn} />
                      </p>
                    )}

                    <div className="row wrap mt-1">
                      <button
                        type="button"
                        onClick={() => handleCopy(pf.id, pf.latexExpression)}
                        className="btn btn-sm"
                        title={toPlainText(language === 'km' ? 'ចម្លង LaTeX' : 'Copy LaTeX')}
                      >
                        {copiedId === pf.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedId === pf.id ? (language === 'km' ? 'បានចម្លង' : 'Copied') : (language === 'km' ? 'ចម្លង' : 'Copy')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playSanctuaryChime('tab');
                          setSelectedSubjectId(pf.subjectId);
                          setFocusedLessonId(pf.lessonId);
                          setBaciiTab('study');
                          setCurrentPortal('bacii');
                          onClose();
                        }}
                        className="btn btn-sm btn-primary"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        <span>{language === 'km' ? 'បើកក្នុងមេរៀន' : 'Jump to lesson'}</span>
                      </button>
                    </div>
                  </div>
                ))
              )
            )}
          </div>
        </div>
      </aside>
    </>
  );
};
