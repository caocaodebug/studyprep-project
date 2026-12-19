import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text?: string | null;
  className?: string;
  block?: boolean;
}

const KNOWN_LATEX_CMDS =
  /\\(?:Delta|frac|dfrac|tfrac|sqrt|lim|int|iint|iiint|oint|sum|prod|binom|vec|bar|hat|dot|ddot|partial|nabla|alpha|beta|gamma|Gamma|delta|epsilon|varepsilon|zeta|eta|theta|Theta|lambda|Lambda|mu|nu|xi|pi|Pi|rho|sigma|Sigma|tau|phi|Phi|varphi|chi|psi|Psi|omega|Omega|sin|cos|tan|cot|arcsin|arccos|arctan|ln|log|exp|cdot|times|div|pm|mp|le|ge|neq|approx|equiv|to|implies|iff|infty|left|right|text|mathrm|mathbf|operatorname)\b/;

/**
 * Recovers JSON-corrupted single-backslash control characters (\f, \b, \t, \r, \n)
 * back into valid LaTeX commands (e.g., \frac, \bar, \text, \tan, \times, \right, \neq).
 */
function recoverLatexControlChars(input: string): string {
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

/**
 * Converts common chemical formulas & ions outside math blocks into KaTeX.
 */
function wrapPlainChemistryTokens(segment: string): string {
  const chemMap: Record<string, string> = {
    'H2SO4': '$\\text{H}_2\\text{SO}_4$',
    'CH3COOH': '$\\text{CH}_3\\text{COOH}$',
    'CH3COO-': '$\\text{CH}_3\\text{COO}^-$',
    'Ca(OH)2': '$\\text{Ca(OH)}_2$',
    'HNO3': '$\\text{HNO}_3$',
    'NaOH': '$\\text{NaOH}$',
    'H3O+': '$\\text{H}_3\\text{O}^+$',
    'NH4+': '$\\text{NH}_4^+$',
    'OH-': '$\\text{OH}^-$',
    'H2O': '$\\text{H}_2\\text{O}$',
    'NH3': '$\\text{NH}_3$',
    'HCl': '$\\text{HCl}$',
    'CO2': '$\\text{CO}_2$',
    'O2': '$\\text{O}_2$',
    'N2': '$\\text{N}_2$',
    'H2': '$\\text{H}_2$',
    'pOH': '$\\text{pOH}$',
    'pH': '$\\text{pH}$',
  };

  return segment.replace(
    /(?<![a-zA-Z0-9_\\$])(H2SO4|CH3COOH|CH3COO-|Ca\(OH\)2|HNO3|NaOH|H3O\+|NH4\+|OH-|H2O|NH3|HCl|CO2|O2|N2|H2|pOH|pH)(?![a-zA-Z0-9_])/g,
    (m) => chemMap[m] || m
  );
}

/**
 * Balanced-delimiter scanner that locates unwrapped LaTeX spans (e.g., (\sin x)' = \cos x,
 * Z = \sqrt{R^2 + (L\omega - \frac{1}{C\omega})^2}, \lim_{x\to 0}\frac{\sin x}{x} = 1)
 * in mixed Khmer/English prose without chopping on inner parentheses.
 */
function wrapBareLatexSpans(input: string, placeholderPrefix: string): string {
  let out = '';
  let i = 0;

  const isStopChar = (ch: string) =>
    ch === '\n' || ch === '។' || ch === ';' || (ch >= '\u1780' && ch <= '\u17FF');

  const isMathWordStart = (idx: number) => {
    const ch = input[idx];
    return /[a-zA-Z0-9_\\(\[{+\-]/.test(ch);
  };

  while (i < input.length) {
    // Skip protected placeholders untouched
    if (input.startsWith(placeholderPrefix, i)) {
      const endPh = input.indexOf('___', i + placeholderPrefix.length);
      if (endPh !== -1) {
        out += input.slice(i, endPh + 3);
        i = endPh + 3;
        continue;
      }
    }

    // Detect start of a LaTeX command like \frac, \lim, \sin, \Delta, etc.
    if (input[i] === '\\' && KNOWN_LATEX_CMDS.test(input.slice(i, i + 24))) {
      // Backtrack left from `out` to capture LHS equation prefix such as `Z = `, `(\sin x)' = `, `f(x) = `, `1/`
      let leftTrim = out.length;
      let parenBalLeft = 0;
      let braceBalLeft = 0;
      let brackBalLeft = 0;
      let sawEqOrOp = false;

      // Scan backward over math-like characters in `out`
      let j = out.length - 1;
      while (j >= 0) {
        const ch = out[j];
        if (isStopChar(ch) || ch === '$' || ch === ':' || ch === '៖') break;
        // Stop before a placeholder
        if (ch === '_' && j >= 2 && out.slice(Math.max(0, j - 30), j + 1).includes(placeholderPrefix)) {
          break;
        }

        if (ch === ')') parenBalLeft++;
        else if (ch === '(') {
          if (parenBalLeft === 0) break;
          parenBalLeft--;
        } else if (ch === '}') braceBalLeft++;
        else if (ch === '{') {
          if (braceBalLeft === 0) break;
          braceBalLeft--;
        } else if (ch === ']') brackBalLeft++;
        else if (ch === '[') {
          if (brackBalLeft === 0) break;
          brackBalLeft--;
        }

        if (ch === '=' || ch === '<' || ch === '>' || ch === '/') {
          sawEqOrOp = true;
        }

        // Stop on prose words (2+ lowercase letters not part of an equation before =)
        if (ch === ' ') {
          // Peek left word
          const beforeSpace = out.slice(0, j).trimEnd();
          const lastWordMatch = beforeSpace.match(/([a-zA-Z]+)$/);
          if (
            lastWordMatch &&
            lastWordMatch[1].length >= 2 &&
            !/^(?:sin|cos|tan|cot|log|ln|lim|exp|pH|pOH|Re|Im|dx|dt|du)$/i.test(lastWordMatch[1]) &&
            parenBalLeft === 0 &&
            braceBalLeft === 0 &&
            brackBalLeft === 0
          ) {
            if (!sawEqOrOp) break;
            // Even if sawEqOrOp, don't pull English prose words before the variable/LHS
            const nextToken = out.slice(j + 1).trimStart();
            if (!/^[=+\-*/<>]/.test(nextToken)) {
              break;
            }
          }
        }

        leftTrim = j;
        j--;
      }

      const prefixRaw = out.slice(leftTrim);
      const leadingWsMatch = prefixRaw.match(/^(\s*)/);
      const leadingWs = leadingWsMatch ? leadingWsMatch[1] : '';
      const capturedLeft = prefixRaw.slice(leadingWs.length);

      // Scan forward from i while inside math expression
      let k = i;
      let parenBal = 0;
      let braceBal = 0;
      let brackBal = 0;

      // Initialize balance from capturedLeft
      for (const ch of capturedLeft) {
        if (ch === '(') parenBal++;
        else if (ch === ')') parenBal = Math.max(0, parenBal - 1);
        else if (ch === '{') braceBal++;
        else if (ch === '}') braceBal = Math.max(0, braceBal - 1);
        else if (ch === '[') brackBal++;
        else if (ch === ']') brackBal = Math.max(0, brackBal - 1);
      }

      while (k < input.length) {
        if (input.startsWith(placeholderPrefix, k)) break;
        const ch = input[k];
        if (ch === '$') break;

        if (ch === '{') braceBal++;
        else if (ch === '}') {
          if (braceBal === 0) break;
          braceBal--;
        } else if (ch === '(') parenBal++;
        else if (ch === ')') {
          if (parenBal === 0) break;
          parenBal--;
        } else if (ch === '[') brackBal++;
        else if (ch === ']') {
          if (brackBal === 0) break;
          brackBal--;
        } else if (braceBal === 0 && parenBal === 0 && brackBal === 0) {
          if (isStopChar(ch)) break;
          if (ch === ',' && input[k + 1] === ' ') break;
          // Stop if we hit a standalone English prose word (e.g., "where", "and", "is")
          if (ch === ' ') {
            const after = input.slice(k + 1);
            if (/^[a-zA-Z]{2,}(?:\s|$|[.,;?!])/.test(after) && !/^(?:sin|cos|tan|cot|log|ln|lim|exp|dx|dt|du|dy|M|mol|Hz|rad|atm|Pa|kg|cm|mm|m|s|J|N|W|K|C|V|A|H|F)\b/.test(after)) {
              break;
            }
            // Stop at space followed by non-math punctuation
            if (/^\s*[\u1780-\u17FF។;]/.test(after)) break;
          }
        }
        k++;
      }

      let rawSpan = (capturedLeft + input.slice(i, k)).trimEnd();
      // Trim trailing lone period or comma if unmatched
      while (/[.,:]$/.test(rawSpan)) {
        rawSpan = rawSpan.slice(0, -1).trimEnd();
      }

      if (rawSpan && isMathWordStart(i)) {
        out = out.slice(0, leftTrim) + leadingWs + `$${rawSpan}$`;
        i = k;
        continue;
      }
    }

    out += input[i];
    i++;
  }

  return out;
}

/**
 * Balanced-delimiter scanner for plain algebraic/physics/chemistry equations
 * without LaTeX backslashes, such as `f(x) = (x^2 - 2x) / (x - 1)` or `pH = -log[H3O+]`.
 */
function wrapPlainEquations(input: string, placeholderPrefix: string): string {
  const lhsStartRe =
    /(?<![a-zA-Z0-9_$\\])(?:PV\s*=|pH\s*\+\s*pOH\s*=|pH\s*=|pOH\s*=|K_?[awbc]\s*=|W\s*=\s*-?P\s*Delta\s*V|E_?[cp]\s*=|\(u\s*v\)'\s*=|f'\([a-z]\)\s*=|f\([a-z]\)\s*=|i\^2\s*=|e\^\{?i\\?pi\}?\s*\+\s*1\s*=)/g;

  let out = '';
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = lhsStartRe.exec(input)) !== null) {
    const start = match.index;
    if (start < lastIndex) continue;

    // Ensure match is not inside a protected placeholder
    const recentChunk = input.slice(Math.max(0, start - 32), start);
    if (recentChunk.includes(placeholderPrefix) && !recentChunk.includes('___')) {
      continue;
    }

    let k = lhsStartRe.lastIndex;
    let parenBal = 0;
    let braceBal = 0;
    let brackBal = 0;

    while (k < input.length) {
      if (input.startsWith(placeholderPrefix, k)) break;
      const ch = input[k];
      if (ch === '$' || ch === '\n' || ch === '។' || ch === ';' || ch === '?' || ch === '!') break;
      if (ch >= '\u1780' && ch <= '\u17FF') break;

      if (ch === '(') parenBal++;
      else if (ch === ')') {
        if (parenBal === 0) break;
        parenBal--;
      } else if (ch === '{') braceBal++;
      else if (ch === '}') {
        if (braceBal === 0) break;
        braceBal--;
      } else if (ch === '[') brackBal++;
      else if (ch === ']') {
        if (brackBal === 0) break;
        brackBal--;
      } else if (parenBal === 0 && braceBal === 0 && brackBal === 0) {
        if (ch === ',' && (input[k + 1] === ' ' || k + 1 >= input.length)) break;
        if (ch === '.' && (input[k + 1] === ' ' || k + 1 >= input.length || !/[0-9]/.test(input[k + 1]))) break;
        if (ch === ' ') {
          const prevNonWs = input.slice(0, k).trimEnd().slice(-1);
          const after = input.slice(k + 1);
          const nextNonWs = after.trimStart()[0] || '';
          const allowBinarySpace = /[=+\-*/]/.test(prevNonWs) || /^[=+\-*/(0-9]/.test(nextNonWs);
          if (!allowBinarySpace) break;
          if (
            /^[a-zA-Z]{2,}(?:\s|$|[.,;?!])/.test(after) &&
            !/^(?:log10?|ln|sin|cos|tan|cot|sqrt|exp|Delta)\b/.test(after)
          ) {
            break;
          }
        }
      }
      k++;
    }

    const eqText = input.slice(start, k).trim();
    if (eqText && !eqText.includes(placeholderPrefix) && parenBal === 0 && braceBal === 0 && brackBal === 0) {
      out += input.slice(lastIndex, start) + `$${eqText}$`;
      lastIndex = k;
      lhsStartRe.lastIndex = k;
    }
  }

  out += input.slice(lastIndex);
  return out;
}

/**
 * Universal LaTeX/KaTeX normalizer:
 * 1. Sanitizes foreign characters (Hebrew, Arabic, Cyrillic) & triple/quadruple dollars
 * 2. Recovers JS corrupted backslashes (\f -> \frac, \t -> \text/\tan/\times, etc.)
 * 3. Normalizes \(...\) and \[...\] to $...$ and $$...$$
 * 4. Protects existing valid $...$ and $$...$$ blocks
 * 5. Auto-detects and wraps bare LaTeX equations, chemistry, exponents, and equations
 * 6. Restores protected blocks cleanly for KaTeX rendering
 */
export function normalizeMathInput(raw: string, block: boolean): string {
  if (!raw) return '';
  if (/^\s*\$+\s*$/.test(raw)) return '';

  // 1. Sanitize foreign scripts, recover corrupted backslash escapes, normalize $$$+ -> $$
  let text = recoverLatexControlChars(
    raw
      .replace(/נפח/g, 'Volume (មាឌ)')
      .replace(/[\u0590-\u05FF]/g, '') // Hebrew
      .replace(/[\u0600-\u06FF]/g, '') // Arabic
      .replace(/[\u0400-\u04FF]/g, '') // Cyrillic
  ).replace(/\${3,}/g, '$$');

  // 2. Convert standard LaTeX delimiters \[...\] and \(...\) to $$...$$ and $...$
  text = text
    .replace(/\\\[([\s\S]+?)\\\]/g, (_m, inner) => `$$${inner.trim()}$$`)
    .replace(/\\\(([\s\S]+?)\\\)/g, (_m, inner) => `$${inner.trim()}$`);

  // 3. Extract and protect existing $$...$$ and $...$ segments so they are not double-wrapped
  const protectedBlocks: string[] = [];
  const placeholderPrefix = '___AIS_KATEX_BLOCK_';

  text = text.replace(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g, (match) => {
    const isDisplay = match.startsWith('$$') && match.endsWith('$$') && match.length > 4;
    let inner = isDisplay ? match.slice(2, -2) : match.slice(1, -1);
    inner = recoverLatexControlChars(inner).replace(/\r?\n/g, ' ').replace(/\$/g, '').trim();
    const cleanedBlock = isDisplay ? `$$${inner}$$` : `$${inner}$`;
    const idx = protectedBlocks.length;
    protectedBlocks.push(cleanedBlock);
    return `${placeholderPrefix}${idx}___`;
  });

  // 4. Outside protected blocks: check if pure math candidate
  const isPureMathCandidate = (candidate: string): boolean => {
    const trimmed = candidate.trim();
    if (!trimmed) return false;
    if (/[\u1780-\u17FF]/.test(trimmed)) return false;
    if (/[.?!]\s+[A-Z]/.test(trimmed)) return false;
    if (trimmed.length > 300) return false;
    // Reject English prose sentences (e.g., "The pH is 7" or "Calculate the value when x = 2")
    const strippedLatexCmds = trimmed.replace(/\\[a-zA-Z]+/g, ' ');
    if (
      /\b(?!(?:sin|cos|tan|cot|log|ln|lim|exp|max|min|det|deg|gcd|lcm|mod|and|or)\b)[a-zA-Z]{2,}\s+(?!(?:sin|cos|tan|cot|log|ln|lim|exp|pH|pOH)\b)[a-zA-Z]{2,}\b/i.test(
        strippedLatexCmds
      )
    ) {
      return false;
    }

    const hasMathCmd = KNOWN_LATEX_CMDS.test(trimmed);
    const hasEquation =
      /(?:^[a-zA-Z0-9_\(\)\[\]' ]+\s*=\s*[-+a-zA-Z0-9_\(\)\[\]\/\*\^\\., ]+$|^(?:pH|pOH|PV|E_?[cp]|W|Z|z|i\^2|f'?\([a-z]\)|y|x)\s*=\s*[-+a-zA-Z0-9_\(\)\[\]\/\*\^\\., ]+$)/.test(
        trimmed
      );
    const hasMathSymbols =
      /(\^\{?-?[0-9a-zA-Z+-]+\}?|_[0-9a-zA-Z]+|\b\d+\/\d+\b|\[H_3O\^?\+?\]|\[OH\^?-\]?)/.test(
        trimmed
      );

    return hasMathCmd || hasEquation || hasMathSymbols;
  };

  if (block && !text.includes(placeholderPrefix) && isPureMathCandidate(text)) {
    text = `$$${text.trim()}$$`;
  } else if (!text.includes(placeholderPrefix) && isPureMathCandidate(text)) {
    text = `$${text.trim()}$`;
  } else {
    // 5. Mixed prose with unwrapped LaTeX, equations, chemistry, or exponents

    // 5a. Balanced-delimiter LaTeX command + equation scanner
    text = wrapBareLatexSpans(text, placeholderPrefix);

    // Re-protect newly wrapped math blocks so subsequent rules don't touch them
    text = text.replace(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g, (match) => {
      if (match.includes(placeholderPrefix)) return match;
      const idx = protectedBlocks.length;
      protectedBlocks.push(match);
      return `${placeholderPrefix}${idx}___`;
    });

    // 5b. Auto-wrap common algebraic/physics/chemistry equations without LaTeX backslashes
    text = wrapPlainEquations(text, placeholderPrefix);
    text = text.replace(/(\$[^$\n]+?\$)/g, (match) => {
      if (match.includes(placeholderPrefix)) return match;
      const idx = protectedBlocks.length;
      protectedBlocks.push(match);
      return `${placeholderPrefix}${idx}___`;
    });

    // 5c. Auto-wrap unwrapped chemistry species & ions (H2O, H2SO4, H3O+, OH-, pH, etc.)
    text = wrapPlainChemistryTokens(text);

    // Re-protect chemistry blocks
    text = text.replace(/(\$[^$\n]+?\$)/g, (match) => {
      if (match.includes(placeholderPrefix)) return match;
      const idx = protectedBlocks.length;
      protectedBlocks.push(match);
      return `${placeholderPrefix}${idx}___`;
    });

    // 5d. Auto-wrap powers, subscripts, and scientific exponent notations (e.g. 10^{-3}, x^2, m/s^2, [H_3O^+])
    text = text.replace(
      /(?<![a-zA-Z0-9_$\\])(\[H_3O\^?\+?\]|\[OH\^?-\]?|10\^\{?-?[0-9]+\}?(?:\s*(?:M|mol\/L|Hz|rad\/s|J|N|W|m\/s|Pa|atm))?|[a-zA-Z0-9]+\/[a-zA-Z]+\^\{?-?[0-9]+\}?|[a-zA-Z]\^\{?-?[0-9a-zA-Z+\-]+\}?|[a-zA-Z]_\{?[0-9a-zA-Z]+\}?)(?=$|[\s,។.;:!?()[\]\u1780-\u17FF])/g,
      (match) => {
        if (match.includes(placeholderPrefix)) return match;
        return `$${match}$`;
      }
    );
  }

  // 6. Restore all protected blocks
  text = text.replace(new RegExp(`${placeholderPrefix}(\\d+)___`, 'g'), (_m, idxStr) => {
    const idx = Number(idxStr);
    return protectedBlocks[idx] || '';
  });

  return text;
}

/**
 * Converts LaTeX-ish content into readable plain text for contexts that cannot
 * render KaTeX HTML (e.g. <option> labels, aria-labels, document titles).
 */
export function toPlainText(input: string): string {
  if (!input) return '';
  const symbolMap: Record<string, string> = {
    '\\alpha': 'α', '\\beta': 'β', '\\gamma': 'γ', '\\Gamma': 'Γ', '\\delta': 'δ', '\\Delta': 'Δ',
    '\\epsilon': 'ε', '\\varepsilon': 'ε', '\\zeta': 'ζ', '\\eta': 'η', '\\theta': 'θ', '\\Theta': 'Θ',
    '\\lambda': 'λ', '\\Lambda': 'Λ', '\\mu': 'μ', '\\nu': 'ν', '\\xi': 'ξ', '\\pi': 'π', '\\Pi': 'Π',
    '\\rho': 'ρ', '\\sigma': 'σ', '\\Sigma': 'Σ', '\\tau': 'τ', '\\phi': 'φ', '\\Phi': 'Φ', '\\varphi': 'φ',
    '\\chi': 'χ', '\\psi': 'ψ', '\\Psi': 'Ψ', '\\omega': 'ω', '\\Omega': 'Ω',
    '\\times': '×', '\\div': '÷', '\\pm': '±', '\\mp': '∓', '\\cdot': '·', '\\to': '→',
    '\\rightarrow': '→', '\\implies': '⟹', '\\iff': '⟺', '\\infty': '∞', '\\circ': '°',
    '\\le': '≤', '\\ge': '≥', '\\neq': '≠', '\\approx': '≈', '\\equiv': '≡',
  };
  let text = recoverLatexControlChars(input);
  // Drop $ delimiters but keep inner content
  text = text.replace(/\$\$?/g, '');
  // \frac{a}{b} -> (a)/(b), \sqrt{x} -> √(x)
  text = text.replace(/\\(?:dfrac|tfrac|frac)\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)');
  text = text.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)');
  // \text{...} / \mathrm{...} / \mathbf{...} -> inner content
  text = text.replace(/\\(?:text|mathrm|mathbf|operatorname|textbf)\{([^{}]*)\}/g, '$1');
  // Named symbols
  text = text.replace(/\\[a-zA-Z]+/g, (m) => symbolMap[m] ?? '');
  // Braces used for grouping -> drop; exponents/subscripts flattened: x^{2} -> x^2, H_{2}O -> H2O
  text = text.replace(/[{}]/g, '');
  return text.replace(/\s{2,}/g, ' ').trim();
}

/**
 * Renders mixed Khmer / English prose containing inline `$...$` and display `$$...$$`
 * LaTeX math segments cleanly via KaTeX.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className = '', block = false }) => {
  if (!text) return null;

  const normalized = normalizeMathInput(text, block);

  const renderLatex = (expr: string, displayMode: boolean, key: string | number) => {
    const sanitizedExpr = recoverLatexControlChars(expr)
      .replace(/\r?\n/g, ' ')
      .replace(/\$/g, '')
      .trim();

    if (!sanitizedExpr) return null;

    try {
      const html = katex.renderToString(sanitizedExpr, {
        displayMode,
        throwOnError: false,
        strict: false,
      });
      return (
        <span
          key={key}
          className={
            displayMode
              ? 'block my-2 overflow-x-auto py-1 text-center font-normal'
              : 'inline-block align-baseline mx-0.5 font-normal'
          }
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } catch {
      return (
        <code key={key} className="font-mono text-xs">
          {sanitizedExpr}
        </code>
      );
    }
  };

  if (block && !normalized.includes('$')) {
    const looksMath =
      !/[\u1780-\u17FF]/.test(normalized) &&
      (KNOWN_LATEX_CMDS.test(normalized) || /[=^_{}\\]/.test(normalized));
    if (looksMath) {
      return <div className={className}>{renderLatex(normalized, true, 'block-raw')}</div>;
    }
    return <div className={className}>{normalized}</div>;
  }

  // Split by $$...$$ first, then by $...$
  const tokens = normalized.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g);

  return (
    <span className={className}>
      {tokens.map((part, idx) => {
        if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
          return renderLatex(part.slice(2, -2), true, idx);
        }
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          return renderLatex(part.slice(1, -1), false, idx);
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
