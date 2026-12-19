import React, { useEffect, useMemo } from 'react';
import { ExamGraphSpec, Language } from '../types';
import { MathText, toPlainText } from './MathText';
import { X, LineChart } from 'lucide-react';

interface GraphRevealModalProps {
  spec: ExamGraphSpec | null;
  language: Language;
  onClose: () => void;
}

const DEFAULT_CURVE_COLORS = ['#2563EB', '#D97706', '#059669', '#DC2626'];

function buildSafeEvaluator(exprRaw: string): ((x: number) => number) | null {
  try {
    let sanitized = (exprRaw || '')
      .trim()
      .replace(/−/g, '-')
      .replace(/\bln\(/g, 'Math.log(')
      .replace(/\blog10\(/g, 'Math.log10(')
      .replace(/\blog\(/g, 'Math.log(')
      .replace(/\bsin\(/g, 'Math.sin(')
      .replace(/\bcos\(/g, 'Math.cos(')
      .replace(/\btan\(/g, 'Math.tan(')
      .replace(/\babs\(/g, 'Math.abs(')
      .replace(/\bsqrt\(/g, 'Math.sqrt(')
      .replace(/\bexp\(/g, 'Math.exp(')
      .replace(/\bpow\(/g, 'Math.pow(')
      .replace(/\bfloor\(/g, 'Math.floor(')
      .replace(/\bceil\(/g, 'Math.ceil(')
      .replace(/\bPI\b/g, 'Math.PI')
      .replace(/\bpi\b/g, 'Math.PI')
      .replace(/(?<![a-zA-Z0-9_.])e(?![a-zA-Z0-9_(])/g, 'Math.E')
      .replace(/\^/g, '**');

    // Prevent double Math.Math.
    sanitized = sanitized.replace(/Math\.Math\./g, 'Math.');

    // Support implicit multiplication (2x, 3(x+1), x(x-1), (x-1)(x+2), 2Math.exp(-x)) while protecting Math.log10(
    sanitized = sanitized
      .replace(/Math\.log10\(/g, '__LOG10__(')
      .replace(/(\d)(?=\s*(?:x\b|\(|Math\.|__LOG10__))/g, '$1*')
      .replace(/\bx(?=\s*(?:\(|Math\.|__LOG10__))/g, 'x*')
      .replace(/\)(?=\s*(?:\(|x\b|Math\.|__LOG10__|\d))/g, ')*')
      .replace(/__LOG10__\(/g, 'Math.log10(');

    // Strict whitelist: strip allowed tokens and check nothing dangerous remains
    const residual = sanitized
      .replace(/Math\.(log10|log|sin|cos|tan|abs|sqrt|exp|pow|floor|ceil|PI|E)/g, '')
      .replace(/\bx\b/g, '')
      .replace(/[0-9.+\-*/()%\s,]/g, '');

    if (residual.length > 0) {
      return null;
    }

    const fn = new Function('x', `"use strict"; return (${sanitized});`) as (x: number) => number;
    // Quick smoke test
    const testVal = fn(1);
    if (typeof testVal !== 'number') return null;
    return fn;
  } catch {
    return null;
  }
}

function niceStep(range: number, targetTicks = 6): number {
  const rough = range / Math.max(1, targetTicks);
  const mag = Math.pow(10, Math.floor(Math.log10(rough)));
  const norm = rough / mag;
  if (norm < 1.5) return 1 * mag;
  if (norm < 3) return 2 * mag;
  if (norm < 7) return 5 * mag;
  return 10 * mag;
}

function formatTick(val: number): string {
  if (Math.abs(val) < 1e-9) return '0';
  if (Math.abs(val) >= 1000 || (Math.abs(val) > 0 && Math.abs(val) < 0.01)) {
    return val.toExponential(1);
  }
  return Number(val.toFixed(2)).toString();
}

export const GraphRevealModal: React.FC<GraphRevealModalProps> = ({ spec, language, onClose }) => {
  useEffect(() => {
    if (!spec) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [spec, onClose]);

  const geometry = useMemo(() => {
    if (!spec) return null;

    const width = 460;
    const height = 310;
    const padL = 52;
    const padR = 24;
    const padT = 24;
    const padB = 42;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    const xMin = Number.isFinite(spec.xMin) ? spec.xMin : -5;
    const xMax = Number.isFinite(spec.xMax) && spec.xMax > xMin ? spec.xMax : xMin + 10;
    const yMin = Number.isFinite(spec.yMin) ? spec.yMin : -5;
    const yMax = Number.isFinite(spec.yMax) && spec.yMax > yMin ? spec.yMax : yMin + 10;

    const toPxX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const toPxY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

    const xStep = niceStep(xMax - xMin, 6);
    const yStep = niceStep(yMax - yMin, 5);

    const xTicks: number[] = [];
    for (let v = Math.ceil(xMin / xStep) * xStep; v <= xMax + 1e-9; v += xStep) {
      xTicks.push(Number(v.toFixed(6)));
    }
    const yTicks: number[] = [];
    for (let v = Math.ceil(yMin / yStep) * yStep; v <= yMax + 1e-9; v += yStep) {
      yTicks.push(Number(v.toFixed(6)));
    }

    const originXVisible = xMin <= 0 && xMax >= 0;
    const originYVisible = yMin <= 0 && yMax >= 0;
    const xAxisPxY = originYVisible ? toPxY(0) : padT + plotH;
    const yAxisPxX = originXVisible ? toPxX(0) : padL;

    // Sample curves into SVG path strings, breaking smoothly across asymptotes or out-of-range spikes
    const curvePaths = (spec.curves || []).map((curve, idx) => {
      const evaluator = buildSafeEvaluator(curve.expressionJs);
      const color = curve.color || DEFAULT_CURVE_COLORS[idx % DEFAULT_CURVE_COLORS.length];
      if (!evaluator) {
        return { label: curve.label, color, segments: [] as string[] };
      }

      const dMin = curve.domainMin !== undefined && Number.isFinite(curve.domainMin) ? Math.max(xMin, curve.domainMin) : xMin;
      const dMax = curve.domainMax !== undefined && Number.isFinite(curve.domainMax) ? Math.min(xMax, curve.domainMax) : xMax;
      const steps = 260;
      const yRange = yMax - yMin;
      const yCapLow = yMin - yRange * 0.35;
      const yCapHigh = yMax + yRange * 0.35;

      const subPaths: string[] = [];
      let currentPts: string[] = [];
      let prevY: number | null = null;

      for (let i = 0; i <= steps; i++) {
        const x = dMin + ((dMax - dMin) * i) / steps;
        let y: number;
        try {
          y = evaluator(x);
        } catch {
          y = NaN;
        }

        const isOutOrInvalid =
          !Number.isFinite(y) ||
          Number.isNaN(y) ||
          y < yCapLow ||
          y > yCapHigh ||
          (prevY !== null && Math.abs(y - prevY) > yRange * 1.15);

        if (isOutOrInvalid) {
          if (currentPts.length >= 2) {
            subPaths.push(`M ${currentPts.join(' L ')}`);
          }
          currentPts = [];
          prevY = Number.isFinite(y) && y >= yCapLow && y <= yCapHigh ? y : null;
        } else {
          currentPts.push(`${toPxX(x).toFixed(1)},${toPxY(y).toFixed(1)}`);
          prevY = y;
        }
      }
      if (currentPts.length >= 2) {
        subPaths.push(`M ${currentPts.join(' L ')}`);
      }

      return { label: curve.label, color, segments: subPaths };
    });

    return {
      width,
      height,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      xMin,
      xMax,
      yMin,
      yMax,
      toPxX,
      toPxY,
      xTicks,
      yTicks,
      xAxisPxY,
      yAxisPxX,
      curvePaths,
    };
  }, [spec]);

  if (!spec || !geometry) return null;

  const {
    width,
    height,
    padL,
    padR,
    padT,
    padB,
    plotW,
    plotH,
    xMin,
    xMax,
    yMin,
    yMax,
    toPxX,
    toPxY,
    xTicks,
    yTicks,
    xAxisPxY,
    yAxisPxX,
    curvePaths,
  } = geometry;

  const hasLegendItems =
    (spec.curves && spec.curves.length > 0) ||
    (spec.asymptotes && spec.asymptotes.length > 0) ||
    (spec.points && spec.points.length > 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={toPlainText(language === 'km' ? spec.titleKm : spec.titleEn)}
    >
      <div
        className="w-full max-w-lg ledger-card shadow-2xl game-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* High-contrast Ledger Crest Header */}
        <div className="ledger-header flex items-start justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold opacity-85">
              <LineChart className="w-3.5 h-3.5" />
              <span>{language === 'km' ? 'ក្រាបបង្ហាញ (Math Graph Preview)' : 'Interactive Math Graph'}</span>
            </div>
            <h4 className="font-khmer-heading font-bold text-sm sm:text-base leading-snug">
              <MathText text={language === 'km' ? spec.titleKm : spec.titleEn} />
            </h4>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors shrink-0"
            aria-label="Close graph modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-3.5">

        {/* Crisp SVG Coordinate Canvas */}
        <div className="rounded-2xl border border-[var(--border-cozy)] bg-white p-2.5 shadow-inner overflow-hidden">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto block select-none text-neutral-800"
          >
            <defs>
              <clipPath id="bacii-graph-clip">
                <rect x={padL} y={padT} width={plotW} height={plotH} />
              </clipPath>
              <marker
                id="bacii-arrow-axis"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#334155" />
              </marker>
              <marker
                id="bacii-arrow-seg"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0F766E" />
              </marker>
            </defs>

            {/* Gridlines */}
            {xTicks.map((t) => {
              const px = toPxX(t);
              return (
                <line
                  key={`gx-${t}`}
                  x1={px}
                  y1={padT}
                  x2={px}
                  y2={padT + plotH}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
              );
            })}
            {yTicks.map((t) => {
              const py = toPxY(t);
              return (
                <line
                  key={`gy-${t}`}
                  x1={padL}
                  y1={py}
                  x2={padL + plotW}
                  y2={py}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
              );
            })}

            {/* Shaded Thermodynamic Work / Area Polygon */}
            {spec.shadedPolygon && spec.shadedPolygon.length >= 3 && (
              <polygon
                clipPath="url(#bacii-graph-clip)"
                points={spec.shadedPolygon
                  .map((pt) => `${toPxX(pt.x).toFixed(1)},${toPxY(pt.y).toFixed(1)}`)
                  .join(' ')}
                fill="#14B8A6"
                fillOpacity="0.18"
                stroke="#0D9488"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
            )}

            {/* Main Axes */}
            <line
              x1={padL}
              y1={xAxisPxY}
              x2={padL + plotW + 6}
              y2={xAxisPxY}
              stroke="#334155"
              strokeWidth="1.5"
              markerEnd="url(#bacii-arrow-axis)"
            />
            <line
              x1={yAxisPxX}
              y1={padT + plotH}
              x2={yAxisPxX}
              y2={padT - 6}
              stroke="#334155"
              strokeWidth="1.5"
              markerEnd="url(#bacii-arrow-axis)"
            />

            {/* Asymptotes (clipped cleanly inside frame) */}
            <g clipPath="url(#bacii-graph-clip)">
              {(spec.asymptotes || []).map((asym, i) => {
                if (asym.kind === 'vertical') {
                  const px = toPxX(asym.a);
                  return (
                    <g key={`asym-${i}`}>
                      <line
                        x1={px}
                        y1={padT}
                        x2={px}
                        y2={padT + plotH}
                        stroke="#EF4444"
                        strokeWidth="1.5"
                        strokeDasharray="5 4"
                      />
                    </g>
                  );
                }
                if (asym.kind === 'horizontal') {
                  const py = toPxY(asym.a);
                  return (
                    <line
                      key={`asym-${i}`}
                      x1={padL}
                      y1={py}
                      x2={padL + plotW}
                      y2={py}
                      stroke="#EF4444"
                      strokeWidth="1.5"
                      strokeDasharray="5 4"
                    />
                  );
                }
                // Oblique: y = a*x + b
                const b = asym.b ?? 0;
                const yStart = asym.a * xMin + b;
                const yEnd = asym.a * xMax + b;
                return (
                  <line
                    key={`asym-${i}`}
                    x1={toPxX(xMin)}
                    y1={toPxY(yStart)}
                    x2={toPxX(xMax)}
                    y2={toPxY(yEnd)}
                    stroke="#EF4444"
                    strokeWidth="1.5"
                    strokeDasharray="5 4"
                  />
                );
              })}

              {/* Function Curves */}
              {curvePaths.map((cp, cIdx) =>
                cp.segments.map((d, sIdx) => (
                  <path
                    key={`curve-${cIdx}-${sIdx}`}
                    d={d}
                    fill="none"
                    stroke={cp.color}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))
              )}

              {/* Thermodynamic / Piecewise Line Segments & Arrows */}
              {(spec.segments || []).map((seg, i) => (
                <g key={`seg-${i}`}>
                  <line
                    x1={toPxX(seg.x1)}
                    y1={toPxY(seg.y1)}
                    x2={toPxX(seg.x2)}
                    y2={toPxY(seg.y2)}
                    stroke={seg.dashed ? '#64748B' : '#0F766E'}
                    strokeWidth={seg.dashed ? '1.5' : '2.3'}
                    strokeDasharray={seg.dashed ? '4 4' : undefined}
                    markerEnd={seg.arrow ? 'url(#bacii-arrow-seg)' : undefined}
                  />
                  {seg.label && (
                    <text
                      x={(toPxX(seg.x1) + toPxX(seg.x2)) / 2}
                      y={(toPxY(seg.y1) + toPxY(seg.y2)) / 2 - 6}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="600"
                      fill="#0F766E"
                    >
                      {toPlainText(seg.label)
                        .replace(/נפח/g, 'Volume')
                        .replace(/[\u0590-\u05FF\u0600-\u06FF\u0400-\u04FF]/g, '')}
                    </text>
                  )}
                </g>
              ))}
            </g>

            {/* Key Plotted Points */}
            {(spec.points || []).map((pt, i) => {
              const px = toPxX(pt.x);
              const py = toPxY(pt.y);
              if (px < padL - 5 || px > padL + plotW + 5 || py < padT - 5 || py > padT + plotH + 5) {
                return null;
              }
              return (
                <g key={`pt-${i}`}>
                  <circle cx={px} cy={py} r="4" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text
                    x={Math.min(padL + plotW - 14, px + 7)}
                    y={Math.max(padT + 11, py - 6)}
                    fontSize="10.5"
                    fontWeight="700"
                    fill="#0F172A"
                  >
                    {toPlainText(pt.label)
                      .replace(/נפח/g, 'Volume')
                      .replace(/[\u0590-\u05FF\u0600-\u06FF\u0400-\u04FF]/g, '')}
                  </text>
                </g>
              );
            })}

            {/* Axis Tick Labels */}
            {xTicks.map((t) => {
              const px = toPxX(t);
              if (Math.abs(t) < 1e-6 && spec.xMin <= 0 && spec.xMax >= 0 && spec.yMin <= 0 && spec.yMax >= 0) {
                return null;
              }
              return (
                <text
                  key={`tx-${t}`}
                  x={px}
                  y={Math.min(height - 14, xAxisPxY + 14)}
                  textAnchor="middle"
                  fontSize="9.5"
                  fill="#475569"
                >
                  {formatTick(t)}
                </text>
              );
            })}
            {yTicks.map((t) => {
              const py = toPxY(t);
              if (Math.abs(t) < 1e-6 && spec.xMin <= 0 && spec.xMax >= 0 && spec.yMin <= 0 && spec.yMax >= 0) {
                return null;
              }
              return (
                <text
                  key={`ty-${t}`}
                  x={Math.max(padL - 6, yAxisPxX - 6)}
                  y={py + 3}
                  textAnchor="end"
                  fontSize="9.5"
                  fill="#475569"
                >
                  {formatTick(t)}
                </text>
              );
            })}

            {/* Axis End Labels */}
            <text
              x={padL + plotW + 4}
              y={Math.min(height - 4, xAxisPxY + 14)}
              textAnchor="end"
              fontSize="11"
              fontWeight="700"
              fill="#0F172A"
            >
              {toPlainText(spec.xLabel || 'x')
                .replace(/נפח/g, 'x')
                .replace(/[\u0590-\u05FF\u0600-\u06FF\u0400-\u04FF]/g, '')
                .trim() || 'x'}
            </text>
            <text
              x={Math.max(10, yAxisPxX + 8)}
              y={padT + 8}
              textAnchor="start"
              fontSize="11"
              fontWeight="700"
              fill="#0F172A"
            >
              {toPlainText(spec.yLabel || 'y')
                .replace(/נפח/g, 'y')
                .replace(/[\u0590-\u05FF\u0600-\u06FF\u0400-\u04FF]/g, '')
                .trim() || 'y'}
            </text>
          </svg>
        </div>

        {/* Compact Legend */}
        {hasLegendItems && (
          <div className="flex flex-wrap gap-1.5 text-[11px]">
            {curvePaths.map((cp, idx) => (
              <span
                key={`leg-c-${idx}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full theme-muted border"
              >
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cp.color }} />
                <MathText text={cp.label} />
              </span>
            ))}
            {(spec.asymptotes || []).map((a, idx) => (
              <span
                key={`leg-a-${idx}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300"
              >
                <span className="w-3 border-t-2 border-dashed border-rose-500" />
                <MathText text={a.label} />
              </span>
            ))}
            {(spec.points || []).slice(0, 4).map((p, idx) => (
              <span
                key={`leg-p-${idx}`}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-full theme-muted border font-mono text-[10px]"
              >
                <MathText text={p.label} /> ({formatTick(p.x)}, {formatTick(p.y)})
              </span>
            ))}
          </div>
        )}
        </div>
      </div>
    </div>
  );
};
