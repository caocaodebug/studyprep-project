import React, { useMemo } from 'react';
import katex from 'katex';

export interface MathTextProps {
  text?: string | null;
  className?: string;
  block?: boolean;
  as?: React.ElementType;
}

export interface TexProps {
  tex: string;
  block?: boolean;
  className?: string;
}

export const Tex: React.FC<TexProps> = ({ tex, block = false, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(String(tex ?? ''), {
        displayMode: block,
        throwOnError: false,
        strict: false,
        output: 'html',
      });
    } catch {
      return String(tex ?? '');
    }
  }, [tex, block]);

  const Tag = block ? 'div' : 'span';
  return (
    <Tag
      className={`${block ? 'block my-1.5 overflow-x-auto text-center' : 'inline-block align-baseline mx-0.5'} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

const SUP_MAP: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  '⁺': '+', '⁻': '-', 'ⁿ': 'n',
};

const SUB_MAP: Record<string, string> = {
  '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
  '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
};

const GREEK_MAP: Record<string, string> = {
  α: '\\alpha', β: '\\beta', γ: '\\gamma', δ: '\\delta', ε: '\\varepsilon', ζ: '\\zeta', η: '\\eta',
  θ: '\\theta', λ: '\\lambda', μ: '\\mu', µ: '\\mu', π: '\\pi', ρ: '\\rho', σ: '\\sigma',
  τ: '\\tau', φ: '\\varphi', ω: '\\omega', Γ: '\\Gamma', Δ: '\\Delta', Θ: '\\Theta',
  Λ: '\\Lambda', Σ: '\\Sigma', Φ: '\\Phi', Ω: '\\Omega',
};

/**
 * Normalizes Unicode math and science notations (Greek, superscripts, subscripts,
 * roots, units, chemical brackets) to standard KaTeX strings.
 */
export function unicodeToLatex(expr: string): string {
  let s = String(expr || '').trim();
  // Normalize superscripts and subscripts
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]+/g, (m) => `^{${[...m].map((c) => SUP_MAP[c] || c).join('')}}`);
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]+/g, (m) => `_{${[...m].map((c) => SUB_MAP[c] || c).join('')}}`);

  // Chemical brackets & equilibrium constants
  s = s.replace(/\b(pH|pOH|Ka|Kb|Kc|Kp|Kw)\b/g, (w) => {
    if (w === 'pH' || w === 'pOH') return `\\mathrm{${w}}`;
    return `${w[0]}_${w[1]}`;
  });
  s = s.replace(/\[([A-Za-z][A-Za-z0-9_{}]*(?:\^\{[+-]\})?)\]/g, '[\\mathrm{$1}]');
  s = s.replace(/√\(([^)]+)\)/g, '\\sqrt{$1}').replace(/√([A-Za-z0-9Δ]+)/g, '\\sqrt{$1}').replace(/√/g, '\\sqrt{}');

  s = s
    .replace(/×/g, ' \\times ')
    .replace(/·/g, ' \\cdot ')
    .replace(/÷/g, ' \\div ')
    .replace(/±/g, ' \\pm ')
    .replace(/∓/g, ' \\mp ')
    .replace(/≤/g, ' \\le ')
    .replace(/≥/g, ' \\ge ')
    .replace(/≠/g, ' \\neq ')
    .replace(/≈/g, ' \\approx ')
    .replace(/⇌/g, ' \\rightleftharpoons ')
    .replace(/→/g, ' \\to ')
    .replace(/⇒/g, ' \\Rightarrow ')
    .replace(/[−–]/g, '-')
    .replace(/∞/g, '\\infty ')
    .replace(/∫/g, '\\int ')
    .replace(/°C/g, '^{\\circ}\\text{C}')
    .replace(/°/g, '^{\\circ}')
    .replace(/%/g, '\\%');

  s = s.replace(/[\u0370-\u03FFµ]/g, (ch) => (GREEK_MAP[ch] ? `${GREEK_MAP[ch]} ` : ch));

  // Common chemical formulas
  s = s.replace(/\b(CH_\{3\}COOH|H_\{2\}SO_\{4\}|NaOH|HCl|KOH|NH_\{3\}|H_\{2\}O|CO_\{2\}|O_\{2\}|N_\{2\}|H_\{2\})\b/g, '\\mathrm{$1}');

  // Unit suffixes preceded by digit or brace
  s = s.replace(/(\d|\})\s+(Hz|kHz|MHz|nm|mH|m\/s|km\/h|mol\/L|mol|atm|Pa|kg|pts|min|M|H|F|V|A|J|W|K)\b/g, '$1\\,\\text{$2}');

  return s.replace(/\s{2,}/g, ' ').trim();
}

/** Recovers JSON-corrupted control chars in LaTeX string */
export function recoverLatexControlChars(input: string): string {
  if (!input) return '';
  return input
    .replace(/\f(?=[a-zA-Z])/g, '\\f')
    .replace(/\x08(?=[a-zA-Z])/g, '\\b')
    .replace(
      /\t(?=(?:ext(?![a-zA-Z])|frac(?![a-zA-Z])|dfrac(?![a-zA-Z])|an(?![a-zA-Z])|au(?![a-zA-Z])|imes(?![a-zA-Z])|heta(?![a-zA-Z])|ilde(?![a-zA-Z])|o(?=\s*(?:[=<>\\0-9a-zA-Z]|$))|op(?![a-zA-Z])|riangle(?![a-zA-Z])))/g,
      '\\t'
    )
    .replace(/\r(?=(?:ight|ho|angle|m))/g, '\\r')
    .replace(/\n(?=(?:eq(?![a-zA-Z])|abla(?![a-zA-Z])|u(?=\s*(?:[=<>∈\\]|$))|ot(?=\s*(?:[=<>∈\\]|$))))/g, '\\n');
}

const DELIM_RE = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\$[^$\n]+?\$|\\\([\s\S]+?\\\))/g;
const KHMER_SPLIT_RE = /([\u1780-\u17FF\u200B]+)/g;
const URL_PROTECT_RE = /(https?:\/\/[^\s)]+|[^\s@]+@[^\s@]+\.[^\s@]+)/g;

/** Matches formulas, math operators, numbers with units, Greek letters, powers, and equations */
const MATH_CHUNK_RE =
  /((?:[\[\]()]?[A-Za-z0-9\u0370-\u03FFµ∫√∞⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ₀₁₂₃₄₅₆₇₈₉'°.,]+(?:\^\{[^}]+\}|\^[A-Za-z0-9(+-]+|_[A-Za-z0-9]+)?[\[\]()]?)(?:\s*(?:=|≈|≠|≤|≥|<|>|±|∓|→|⇒|⇌|×|·|÷|−|\+|-|\/|\*|∧)\s*(?:[\[\]()]?[A-Za-z0-9\u0370-\u03FFµ∫√∞⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ₀₁₂₃₄₅₆₇₈₉'°.,]+(?:\^\{[^}]+\}|\^[A-Za-z0-9(+-]+|_[A-Za-z0-9]+)?[\[\]()]?))+|[+-]?\d+(?:[.,]\d+)?(?:\s*[×*]\s*10(?:[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+|\^-?\d+))?(?:\s*(?:Ω|µF|μF|mH|nF|kHz|MHz|Hz|nm|mol\/L|m\/s|km\/h|atm|Pa|kg|°C|°|%|M|H|F|V|A|J|W|K|pts|min))?|[A-Za-z\u0370-\u03FFµ][A-Za-z0-9]*(?:[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ₀₁₂₃₄₅₆₇₈₉]+|\^[A-Za-z0-9-]+|_[A-Za-z0-9]+)|[αβγδεζηθλμπρστφωΔΘΛΣΦΩ]|√\([^)]+\)|√[A-Za-z0-9Δ]+)/g;

function shouldFormatAsMath(tok: string): boolean {
  if (!tok || !tok.trim()) return false;
  const s = tok.trim();
  // Skip pure alphabetic English words connected by ASCII hyphens
  if (/^[A-Za-z]+(?:-[A-Za-z]+)+$/.test(s)) return false;
  // Skip slash-separated plain English pairs (e.g. "and/or", "True/False")
  if (/^[A-Za-z]+(?:\/[A-Za-z]+)+$/.test(s) && s.length > 5 && !/[=^_()]/.test(s)) return false;
  // Require at least one digit, math symbol, operator, Greek letter, or unit
  return /[\d=≈≠≤≥<>±∓→⇒⇌×·÷−^_√∫∞°%\u0370-\u03FFµ⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ₀₁₂₃₄₅₆₇₈₉]/.test(s);
}

function renderNonKhmer(text: string, keyPrefix: string): React.ReactNode {
  return text.split(URL_PROTECT_RE).map((seg, ui) => {
    if (!seg) return null;
    if (URL_PROTECT_RE.test(seg)) {
      URL_PROTECT_RE.lastIndex = 0;
      return <React.Fragment key={`${keyPrefix}-u${ui}`}>{seg}</React.Fragment>;
    }
    const out: React.ReactNode[] = [];
    let last = 0;
    MATH_CHUNK_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = MATH_CHUNK_RE.exec(seg)) !== null) {
      const idx = m.index;
      const val = m[0];
      if (!shouldFormatAsMath(val)) continue;
      if (idx > last) out.push(seg.slice(last, idx));
      out.push(<Tex key={`${keyPrefix}-u${ui}-m${idx}`} tex={unicodeToLatex(val)} />);
      last = idx + val.length;
    }
    if (last < seg.length) out.push(seg.slice(last));
    return <React.Fragment key={`${keyPrefix}-u${ui}`}>{out}</React.Fragment>;
  });
}

/**
 * Universal plain text converter for option labels, aria-labels, and page titles.
 */
export function toPlainText(input: string): string {
  if (!input) return '';
  const symbolMap: Record<string, string> = {
    '\\alpha': 'α', '\\beta': 'β', '\\gamma': 'γ', '\\Gamma': 'Δ', '\\delta': 'δ', '\\Delta': 'Δ',
    '\\epsilon': 'ε', '\\theta': 'θ', '\\lambda': 'λ', '\\mu': 'μ', '\\pi': 'π', '\\sigma': 'σ',
    '\\omega': 'ω', '\\Omega': 'Ω', '\\times': '×', '\\div': '÷', '\\pm': '±', '\\le': '≤', '\\ge': '≥',
  };
  let text = recoverLatexControlChars(input).replace(/\$\$?/g, '');
  text = text.replace(/\\(?:dfrac|tfrac|frac)\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)');
  text = text.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)');
  text = text.replace(/\\(?:text|mathrm|mathbf)\{([^{}]*)\}/g, '$1');
  text = text.replace(/\\[a-zA-Z]+/g, (m) => symbolMap[m] ?? '');
  text = text.replace(/[{}]/g, '');
  return text.replace(/\s{2,}/g, ' ').trim();
}

/**
 * Master MathText component: converts all math formulas, equations, numbers with units,
 * scientific notations, and LaTeX spans into pristine KaTeX output, preserving Khmer text
 * and plain words untouched.
 */
export const MathText: React.FC<MathTextProps> = ({
  text,
  className = '',
  block = false,
  as: Tag = 'span',
}) => {
  const raw = recoverLatexControlChars(String(text ?? ''));
  if (!raw.trim()) return null;

  const parts = raw.split(DELIM_RE);

  const nodes = parts.map((part, i) => {
    if (!part) return null;

    if (
      (part.startsWith('$$') && part.endsWith('$$')) ||
      (part.startsWith('\\[') && part.endsWith('\\]'))
    ) {
      const inner = part.slice(2, -2).trim();
      return <Tex key={`b-${i}`} tex={inner} block className={className} />;
    }

    if (
      (part.startsWith('$') && part.endsWith('$')) ||
      (part.startsWith('\\(') && part.endsWith('\\)'))
    ) {
      const inner = part.startsWith('$') ? part.slice(1, -1).trim() : part.slice(2, -2).trim();
      return <Tex key={`i-${i}`} tex={inner} className={className} />;
    }

    // Free text outside explicit $ delimiters: split Khmer and process numbers/formulas
    return part.split(KHMER_SPLIT_RE).map((sub, j) => {
      if (!sub) return null;
      if (/^[\u1780-\u17FF\u200B]+$/.test(sub)) {
        return <React.Fragment key={`k-${i}-${j}`}>{sub}</React.Fragment>;
      }
      return <React.Fragment key={`n-${i}-${j}`}>{renderNonKhmer(sub, `${i}-${j}`)}</React.Fragment>;
    });
  });

  if (block && Tag === 'span') {
    return <div className={className}>{nodes}</div>;
  }
  if (Tag === React.Fragment) {
    return <>{nodes}</>;
  }
  const Component = Tag as React.ElementType;
  return <Component className={className}>{nodes}</Component>;
};

export default MathText;
