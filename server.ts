import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Ensure user upload directory exists (kept strictly separate from /public/assets/aistudio originals)
const uploadsDir = path.resolve(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use(express.json({ limit: '15mb' }));
app.use('/uploads', express.static(uploadsDir));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 },
});

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function sanitizeForeignText(input: string): string {
  if (!input) return '';
  return input
    .replace(/נפח/g, 'Volume (មាឌ)')
    .replace(/[\u0590-\u05FF]/g, '') // Hebrew
    .replace(/[\u0600-\u06FF]/g, '') // Arabic
    .replace(/[\u0400-\u04FF]/g, ''); // Cyrillic
}

function recoverLatexControlCharsServer(input: string): string {
  if (!input) return '';
  return input
    .replace(/\f(?=[a-zA-Z])/g, '\\f')
    .replace(/\x08(?=[a-zA-Z])/g, '\\b')
    .replace(
      /\t(?=(?:ext(?![a-zA-Z])|frac(?![a-zA-Z])|dfrac(?![a-zA-Z])|an(?![a-zA-Z])|au(?![a-zA-Z])|imes(?![a-zA-Z])|heta(?![a-zA-Z])|ilde(?![a-zA-Z])|o(?=\s*(?:[=<>\\0-9a-zA-Z]|$))|op(?![a-zA-Z])|riangle(?![a-zA-Z])))/g,
      '\\t'
    )
    .replace(/\r(?=(?:ight|ho|angle|m))/g, '\\r')
    .replace(/\n(?=(?:eq(?![a-zA-Z])|abla(?![a-zA-Z])|u(?=\s*(?:[=<>∈\\]|$))|ot(?=\s*(?:[=<>∈\\]|$))))/g, '\\n')
    .replace(/\${3,}/g, '$$');
}

function sanitizeObjectText(obj: any): any {
  if (typeof obj === 'string') {
    return recoverLatexControlCharsServer(sanitizeForeignText(obj));
  }
  if (Array.isArray(obj)) {
    return obj.map(sanitizeObjectText);
  }
  if (obj !== null && typeof obj === 'object') {
    const res: Record<string, any> = {};
    for (const key of Object.keys(obj)) {
      res[key] = sanitizeObjectText(obj[key]);
    }
    return res;
  }
  return obj;
}

function parseJsonSafe(rawText: string | undefined, fallbackMsg: string) {
  if (!rawText) {
    throw new Error(fallbackMsg);
  }
  const cleaned = sanitizeForeignText(
    rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim()
  );
  let parsed: any;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    // Recover invalid single-backslash LaTeX escapes inside JSON strings (e.g., \lim, \sin, \alpha, \partial)
    const repaired = cleaned.replace(/\\(?!["\\/bfnrtu])/g, '\\\\');
    try {
      parsed = JSON.parse(repaired);
    } catch {
      const firstBrace = repaired.indexOf('{');
      const lastBrace = repaired.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace > firstBrace) {
        try {
          parsed = JSON.parse(repaired.slice(firstBrace, lastBrace + 1));
        } catch {
          throw new Error(fallbackMsg);
        }
      } else {
        throw new Error(fallbackMsg);
      }
    }
  }
  return sanitizeObjectText(parsed);
}

const LITE_MODEL = 'gemini-3.5-flash-lite';
const REASONING_MODEL = 'gemini-4-hydrogen';

const PRECISION_AND_KATEX_RULE = `CALCULATION, KATEX & LANGUAGE MANDATES:
1. STRICT KATEX FORMATTING (MANDATORY):
   - Wrap EVERY single mathematical formula, expression, equation, variable, fraction, power, square root, limit, integral, derivative, vector, chemical equation/ion, and scientific unit in proper KaTeX formatting using $...$ for inline and $$...$$ for display equations.
   - For example: write "$f'(x) = 3x^2 - 6x$", "$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$", "$\\Delta U = Q + W$", "$pH = -\\log[H_3O^+]$", "$\\text{H}_2\\text{SO}_4$", "$10^{-3}\\;\\text{M}$", "$E_c = \\frac{1}{2}mv^2$".
   - NEVER leave raw LaTeX commands like "\\frac{1}{2}" or "\\lim" or "\\Delta" without surrounding dollar delimiters $...$.
   - NEVER use plain text pseudo-math like "x^2", "m/s^2", "1/2", "H2O", "10^-3" outside $...$.
2. Exact vs Decimal Precision:
   - Keep exact simplified fractions ($\\frac{a}{b}$) and exact symbolic forms (radicals $\\sqrt{k}$, $\\pi$, $e$, $\\ln$) exact in Math and algebraic derivations.
   - Whenever an indivisible ratio $\\frac{a}{b}$ is converted into a raw decimal number (or Physics/Chemistry/Biology yields a decimal), compute it carefully and format with AT LEAST 2 DECIMAL PLACES ($X.nm$, e.g. $0.67$, $12.34$, $1.85$). Never drop decimals or miscalculate basic division.
3. STRICT LANGUAGE PURITY (MANDATORY):
   - Output MUST BE strictly in Khmer (ភាសាខ្មែរ) and English/standard Latin characters.
   - NEVER output any Hebrew characters (absolutely forbid "נפח" or any letters from א to ת), Arabic, Russian/Cyrillic, or Chinese/CJK characters.
   - For volume in physical science, strictly use "Volume", "V", or "មាឌ". NEVER use foreign terms.`;

function buildGraphSpecSchema() {
  return {
    type: Type.OBJECT,
    properties: {
      graphType: { type: Type.STRING, enum: ['function_2d'] },
      titleKm: { type: Type.STRING },
      titleEn: { type: Type.STRING },
      xLabel: { type: Type.STRING },
      yLabel: { type: Type.STRING },
      xMin: { type: Type.NUMBER },
      xMax: { type: Type.NUMBER },
      yMin: { type: Type.NUMBER },
      yMax: { type: Type.NUMBER },
      curves: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            expressionJs: { type: Type.STRING },
            label: { type: Type.STRING },
            color: { type: Type.STRING },
            domainMin: { type: Type.NUMBER },
            domainMax: { type: Type.NUMBER },
          },
          required: ['expressionJs', 'label'],
        },
      },
      asymptotes: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            kind: { type: Type.STRING, enum: ['vertical', 'horizontal', 'oblique'] },
            a: { type: Type.NUMBER },
            b: { type: Type.NUMBER },
            label: { type: Type.STRING },
          },
          required: ['kind', 'a', 'label'],
        },
      },
      segments: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            x1: { type: Type.NUMBER },
            y1: { type: Type.NUMBER },
            x2: { type: Type.NUMBER },
            y2: { type: Type.NUMBER },
            label: { type: Type.STRING },
            dashed: { type: Type.BOOLEAN },
            arrow: { type: Type.BOOLEAN },
          },
          required: ['x1', 'y1', 'x2', 'y2'],
        },
      },
      shadedPolygon: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            x: { type: Type.NUMBER },
            y: { type: Type.NUMBER },
          },
          required: ['x', 'y'],
        },
      },
      points: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            x: { type: Type.NUMBER },
            y: { type: Type.NUMBER },
            label: { type: Type.STRING },
          },
          required: ['x', 'y', 'label'],
        },
      },
    },
    required: ['graphType', 'titleKm', 'titleEn', 'xLabel', 'yLabel', 'xMin', 'xMax', 'yMin', 'yMax'],
  };
}

function sanitizeGraphSpec(raw: any) {
  if (!raw || typeof raw !== 'object') return undefined;
  const xMin = Number(raw.xMin);
  const xMax = Number(raw.xMax);
  const yMin = Number(raw.yMin);
  const yMax = Number(raw.yMax);
  if (
    !Number.isFinite(xMin) ||
    !Number.isFinite(xMax) ||
    !Number.isFinite(yMin) ||
    !Number.isFinite(yMax) ||
    xMax <= xMin ||
    yMax <= yMin
  ) {
    return undefined;
  }
  const hasContent =
    (Array.isArray(raw.curves) && raw.curves.length > 0) ||
    (Array.isArray(raw.segments) && raw.segments.length > 0) ||
    (Array.isArray(raw.points) && raw.points.length > 0);
  if (!hasContent) return undefined;
  const xLabel = sanitizeForeignText(String(raw.xLabel || 'x')).trim() || 'x';
  const yLabel = sanitizeForeignText(String(raw.yLabel || 'y')).trim() || 'y';
  return {
    ...raw,
    xLabel,
    yLabel,
  };
}

function isTransientError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return /503|429|500|404|NOT_FOUND|UNAVAILABLE|RESOURCE_EXHAUSTED|high demand|overloaded|timed out|ECONNRESET/i.test(msg);
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} timed out after ${timeoutMs}ms`)), timeoutMs);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function generateContentResilient(
  ai: GoogleGenAI,
  request: {
    contents: any;
    config?: Record<string, any>;
    primaryModel?: 'gemini-3.5-flash-lite' | 'gemini-4-hydrogen';
    thinkingLevel?: ThinkingLevel;
    timeoutMs?: number;
  }
) {
  const primary = request.primaryModel ?? LITE_MODEL;
  const timeoutMs = request.timeoutMs ?? (primary === REASONING_MODEL ? 50000 : 30000);

  // Respect skill constraints: gemini-4-hydrogen only supports LOW/MEDIUM (never MINIMAL)
  const attempts: Array<{ model: string; thinkingLevel: ThinkingLevel; delayMs: number }> =
    primary === REASONING_MODEL
      ? [
          {
            model: REASONING_MODEL,
            thinkingLevel:
              request.thinkingLevel === ThinkingLevel.MEDIUM ? ThinkingLevel.MEDIUM : ThinkingLevel.LOW,
            delayMs: 0,
          },
          { model: LITE_MODEL, thinkingLevel: ThinkingLevel.MINIMAL, delayMs: 300 },
          { model: LITE_MODEL, thinkingLevel: ThinkingLevel.LOW, delayMs: 700 },
        ]
      : [
          { model: LITE_MODEL, thinkingLevel: request.thinkingLevel ?? ThinkingLevel.MINIMAL, delayMs: 0 },
          { model: LITE_MODEL, thinkingLevel: ThinkingLevel.LOW, delayMs: 300 },
          { model: LITE_MODEL, thinkingLevel: ThinkingLevel.MINIMAL, delayMs: 700 },
          { model: REASONING_MODEL, thinkingLevel: ThinkingLevel.LOW, delayMs: 1200 },
        ];

  let lastError: unknown;
  for (let i = 0; i < attempts.length; i++) {
    const attempt = attempts[i];
    if (attempt.delayMs > 0) {
      await new Promise((r) => setTimeout(r, attempt.delayMs));
    }
    try {
      return await withTimeout(
        ai.models.generateContent({
          model: attempt.model,
          contents: request.contents,
          config: {
            ...(request.config || {}),
            thinkingConfig: { thinkingLevel: attempt.thinkingLevel },
          },
        }),
        timeoutMs,
        attempt.model
      );
    } catch (err) {
      lastError = err;
      if (!isTransientError(err) || i === attempts.length - 1) {
        throw err;
      }
      console.warn(`Transient error on ${attempt.model}, retrying next tier...`, err instanceof Error ? err.message : err);
    }
  }
  throw lastError;
}

// Server-side in-memory cache for verified Lesson YouTube videos & playlists
interface CachedVideoItem {
  videoId: string;
  playlistId?: string;
  isPlaylist?: boolean;
  title: string;
  channelName: string;
  thumbnailUrl: string;
  embedUrl: string;
  isTrustedChannel: boolean;
  relevanceReasonKm: string;
  relevanceReasonEn: string;
}

interface CachedLessonVideo {
  lessonId: string;
  searchQuery: string;
  partNumber?: number | null;
  mode: 'video' | 'playlist';
  primaryVideo: CachedVideoItem;
  alternatives: CachedVideoItem[];
  cachedAt: string;
}
const lessonVideoCache = new Map<string, CachedLessonVideo>();

const TRUSTED_CHANNEL_PATTERNS = [
  /moeys/i,
  /ក្រសួងអប់រំ/,
  /start\s*up/i,
  /startup/i,
  /stem/i,
  /e-school/i,
  /eschool/i,
  /kim\s*rachana/i,
  /បាក់ឌុប/,
  /ថ្នាក់ទី១២/,
  /khmer\s*academy/i,
  /math\s*kh/i,
  /phy\s*kh/i,
  /chem\s*kh/i,
  /sala\s*digital/i,
];

function isTrustedCambodianChannel(channelName: string, videoTitle: string): boolean {
  return TRUSTED_CHANNEL_PATTERNS.some((re) => re.test(channelName) || re.test(videoTitle));
}

async function fetchYoutubeSearchIds(query: string): Promise<string[]> {
  try {
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    const resp = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36',
        'Accept-Language': 'km-KH,km;q=0.9,en-US;q=0.8,en;q=0.7',
      },
      signal: AbortSignal.timeout(7000),
    });
    if (!resp.ok) return [];
    const html = await resp.text();
    const matches = [...html.matchAll(/"videoId":"([a-zA-Z0-9_-]{11})"/g)].map((m) => m[1]);
    return Array.from(new Set(matches));
  } catch {
    return [];
  }
}

async function verifyYoutubeEmbeddable(
  videoId: string
): Promise<{ videoId: string; playlistId?: string; isPlaylist?: boolean; title: string; channelName: string; thumbnailUrl: string; isTrustedChannel: boolean } | null> {
  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&format=json`;
    const resp = await fetch(oembedUrl, { signal: AbortSignal.timeout(5000) });
    if (!resp.ok) return null;
    const data = (await resp.json()) as { title?: string; author_name?: string; thumbnail_url?: string };
    const title = String(data.title || '').trim();
    const channelName = String(data.author_name || 'YouTube Educator').trim();
    if (!title) return null;
    // Reject non-target languages (Hebrew, Arabic, Cyrillic, Chinese)
    if (/[\u0590-\u05FF\u0600-\u06FF\u0400-\u04FF\u4E00-\u9FFF]/.test(`${title} ${channelName}`)) {
      return null;
    }
    // Filter out obvious shorts/music/gaming noise
    if (/#shorts|official music video|mv\b|gaming|karaoke/i.test(title)) {
      return null;
    }
    return {
      videoId,
      isPlaylist: false,
      title,
      channelName,
      thumbnailUrl: data.thumbnail_url || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      isTrustedChannel: isTrustedCambodianChannel(channelName, title),
    };
  } catch {
    return null;
  }
}

async function fetchYoutubeSearchPlaylists(query: string): Promise<string[]> {
  try {
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}&sp=EgIQAw%3D%3D`;
    const resp = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36',
        'Accept-Language': 'km-KH,km;q=0.9,en-US;q=0.8,en;q=0.7',
      },
      signal: AbortSignal.timeout(7000),
    });
    if (!resp.ok) return [];
    const html = await resp.text();
    const matches = [...html.matchAll(/"playlistId":"(PL[a-zA-Z0-9_-]{10,})"/g)].map((m) => m[1]);
    return Array.from(new Set(matches));
  } catch {
    return [];
  }
}

async function verifyYoutubePlaylistEmbeddable(
  playlistId: string
): Promise<{ videoId: string; playlistId?: string; isPlaylist?: boolean; title: string; channelName: string; thumbnailUrl: string; isTrustedChannel: boolean } | null> {
  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/playlist?list=${playlistId}`)}&format=json`;
    const resp = await fetch(oembedUrl, { signal: AbortSignal.timeout(5000) });
    if (!resp.ok) return null;
    const data = (await resp.json()) as { title?: string; author_name?: string; thumbnail_url?: string };
    const title = String(data.title || '').trim();
    const channelName = String(data.author_name || 'YouTube Educator').trim();
    if (!title) return null;
    // Reject non-target languages (Hebrew, Arabic, Cyrillic, Chinese)
    if (/[\u0590-\u05FF\u0600-\u06FF\u0400-\u04FF\u4E00-\u9FFF]/.test(`${title} ${channelName}`)) {
      return null;
    }
    if (/#shorts|official music video|mv\b|gaming|karaoke/i.test(title)) {
      return null;
    }
    return {
      videoId: playlistId,
      playlistId,
      isPlaylist: true,
      title,
      channelName,
      thumbnailUrl: data.thumbnail_url || 'https://i.ytimg.com/img/no_thumbnail.jpg',
      isTrustedChannel: isTrustedCambodianChannel(channelName, title),
    };
  } catch {
    return null;
  }
}

const EXERCISE_STYLE_ROTATION = [
  {
    key: 'inverse-parameter',
    label: 'Inverse Parameter Deduction (find unknown constants/conditions from a given target value)',
  },
  {
    key: 'multi-step-scenario',
    label: 'Multi-Step BACII Experimental / Physical Scenario (sequential dependency A -> B -> C)',
  },
  {
    key: 'boundary-asymptote',
    label: 'Boundary, Extremum, or Sign-Condition Analysis (test edge cases and validity limits)',
  },
  {
    key: 'coupled-synthesis',
    label: 'Coupled Formula Synthesis (combine two distinct formulas from the lesson or Personal Formulas)',
  },
  {
    key: 'real-world-cambodia',
    label: 'Applied Cambodian Real-World Context (laboratory, engineering, or Grade 12 exam framing)',
  },
  {
    key: 'ratio-sensitivity',
    label: 'Comparative Ratio / Factor Variation (how outputs change when inputs double/halve)',
  },
  {
    key: 'reverse-proof',
    label: 'Justification & Verification Proof (show why a specific expression holds and evaluate)',
  },
  {
    key: 'error-trap-twist',
    label: 'Unit / Domain Trap Twist (classic BACII exam trap testing precision and sign/unit conversion)',
  },
];

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// 0. Lesson Video & Playlist Finder + Verifier (supports "បាក់ឌុប" / "ថ្នាក់ទី១២" + lesson + "ភាគ [x]" / "Part [x]" + Playlists)
app.post('/api/ai/lesson-video', async (req, res) => {
  try {
    const {
      lessonId,
      subjectId,
      lessonTitleKm,
      lessonTitleEn,
      overviewEn,
      partNumber = null,
      searchPrefix = 'auto',
      mode = 'video',
      customQuery = '',
      forceRefresh,
      excludeVideoIds,
    } = req.body as {
      lessonId: string;
      subjectId: string;
      lessonTitleKm: string;
      lessonTitleEn: string;
      overviewEn?: string;
      partNumber?: number | null;
      searchPrefix?: 'auto' | 'bacii' | 'grade12';
      mode?: 'video' | 'playlist';
      customQuery?: string;
      forceRefresh?: boolean;
      excludeVideoIds?: string[];
    };

    if (!lessonId || (!lessonTitleKm && !lessonTitleEn)) {
      res.status(400).json({ error: 'Lesson identifier and title are required to find a video.' });
      return;
    }

    const parsedPart =
      partNumber !== null && partNumber !== undefined && Number(partNumber) >= 1
        ? Math.min(50, Math.max(1, Math.round(Number(partNumber))))
        : null;
    const resolvedMode: 'video' | 'playlist' = mode === 'playlist' ? 'playlist' : 'video';
    const resolvedPrefix: 'auto' | 'bacii' | 'grade12' =
      searchPrefix === 'bacii' || searchPrefix === 'grade12' ? searchPrefix : 'auto';
    const trimmedCustomQuery = typeof customQuery === 'string' ? customQuery.trim() : '';

    const cacheKey = trimmedCustomQuery
      ? `${lessonId}:${subjectId || 'all'}:mode=${resolvedMode}:custom=${encodeURIComponent(trimmedCustomQuery)}`
      : `${lessonId}:${subjectId || 'all'}:mode=${resolvedMode}:prefix=${resolvedPrefix}:part=${parsedPart ?? 'all'}`;
    if (!forceRefresh && lessonVideoCache.has(cacheKey)) {
      res.json(lessonVideoCache.get(cacheKey));
      return;
    }

    const cleanKm = (lessonTitleKm || '').replace(/[()៖]/g, ' ').trim();
    const cleanEn = (lessonTitleEn || '').replace(/[():]/g, ' ').trim();
    const lessonQueryName = cleanKm || cleanEn;

    const buildQueries = (part: number | null): string[] => {
      if (trimmedCustomQuery) {
        return [trimmedCustomQuery];
      }
      if (part !== null) {
        if (resolvedPrefix === 'bacii') {
          return [
            `បាក់ឌុប ${lessonQueryName} ភាគ ${part}`,
            `បាក់ឌុប ${lessonQueryName} Part ${part}`,
            ...(subjectId === 'english' && cleanEn ? [`BACII Grade 12 ${cleanEn} Part ${part}`] : []),
          ];
        }
        if (resolvedPrefix === 'grade12') {
          return [
            `ថ្នាក់ទី១២ ${lessonQueryName} ភាគ ${part}`,
            `ថ្នាក់ទី១២ ${lessonQueryName} Part ${part}`,
            ...(subjectId === 'english' && cleanEn ? [`Grade 12 ${cleanEn} Part ${part}`] : []),
          ];
        }
        return [
          `ថ្នាក់ទី១២ ${lessonQueryName} ភាគ ${part}`,
          `បាក់ឌុប ${lessonQueryName} ភាគ ${part}`,
          `ថ្នាក់ទី១២ ${lessonQueryName} Part ${part}`,
          ...(subjectId === 'english' && cleanEn ? [`Grade 12 BACII ${cleanEn} Part ${part}`] : []),
        ];
      }

      if (resolvedPrefix === 'bacii') {
        return [
          `បាក់ឌុប ${lessonQueryName}`,
          `បាក់ឌុប ${lessonQueryName} MoEYS OR STARTUP OR STEM`,
          ...(subjectId === 'english' && cleanEn ? [`BACII Cambodia ${cleanEn}`] : []),
        ];
      }
      if (resolvedPrefix === 'grade12') {
        return [
          `ថ្នាក់ទី១២ ${lessonQueryName}`,
          `ថ្នាក់ទី១២ ${lessonQueryName} MoEYS OR STARTUP OR STEM`,
          ...(subjectId === 'english' && cleanEn ? [`Grade 12 ${cleanEn}`] : []),
        ];
      }
      return [
        `ថ្នាក់ទី១២ ${lessonQueryName} បាក់ឌុប`,
        `បាក់ឌុប ${lessonQueryName} MoEYS OR STARTUP OR STEM`,
        subjectId === 'english' && cleanEn ? `Grade 12 English BACII Cambodia ${cleanEn}` : `ថ្នាក់ទី១២ ${lessonQueryName}`,
      ];
    };

    const searchQueries = buildQueries(parsedPart);
    const excludeSet = new Set(excludeVideoIds || []);

    let verifiedRaw: Array<{
      videoId: string;
      playlistId?: string;
      isPlaylist?: boolean;
      title: string;
      channelName: string;
      thumbnailUrl: string;
      isTrustedChannel: boolean;
    }> = [];

    if (resolvedMode === 'playlist') {
      const playlistBatches = await Promise.all(searchQueries.slice(0, 2).map((q) => fetchYoutubeSearchPlaylists(q)));
      let candidatePlaylistIds = Array.from(new Set(playlistBatches.flat()));
      // If user searched playlist + specific part number and nothing matched, fallback cleanly to full lesson playlist queries
      if (candidatePlaylistIds.length === 0 && parsedPart !== null) {
        const generalBatches = await Promise.all(buildQueries(null).slice(0, 2).map((q) => fetchYoutubeSearchPlaylists(q)));
        candidatePlaylistIds = Array.from(new Set(generalBatches.flat()));
      }
      const filteredPlaylistIds = candidatePlaylistIds.filter((id) => !excludeSet.has(id)).slice(0, 10);
      verifiedRaw = (await Promise.all(filteredPlaylistIds.map((id) => verifyYoutubePlaylistEmbeddable(id)))).filter(
        (v): v is NonNullable<typeof v> => v !== null
      );
    } else {
      const idBatches = await Promise.all(searchQueries.slice(0, 2).map((q) => fetchYoutubeSearchIds(q)));
      let candidateIds = Array.from(new Set(idBatches.flat()));
      if (candidateIds.length < 4 && searchQueries[2]) {
        const extraIds = await fetchYoutubeSearchIds(searchQueries[2]);
        candidateIds = Array.from(new Set([...candidateIds, ...extraIds]));
      }
      const filteredIds = candidateIds.filter((id) => !excludeSet.has(id)).slice(0, 10);
      verifiedRaw = (await Promise.all(filteredIds.map((id) => verifyYoutubeEmbeddable(id)))).filter(
        (v): v is NonNullable<typeof v> => v !== null
      );
    }

    if (verifiedRaw.length === 0) {
      res.status(404).json({
        error:
          resolvedMode === 'playlist'
            ? 'No verified embeddable Grade 12 YouTube playlist was found for this query right now. Try switching back to Single Video or clearing the Part filter.'
            : 'No verified embeddable Grade 12 YouTube video was found for this lesson/part right now. Please try another part number or refresh.',
      });
      return;
    }

    // Score candidates: prefer Part [x] / ភាគ [x] match if requested + trusted Cambodian channels
    const partMatchRegex =
      parsedPart !== null
        ? new RegExp(`(ភាគ\\s*0?${parsedPart}|part\\s*0?${parsedPart}|ep\\.?\\s*0?${parsedPart})`, 'i')
        : null;

    const sortedCandidates = [...verifiedRaw].sort((a, b) => {
      const scoreA = (partMatchRegex && partMatchRegex.test(a.title) ? 2 : 0) + (a.isTrustedChannel ? 1 : 0);
      const scoreB = (partMatchRegex && partMatchRegex.test(b.title) ? 2 : 0) + (b.isTrustedChannel ? 1 : 0);
      return scoreB - scoreA;
    });

    let chosenPrimary = sortedCandidates[0];
    let relevanceReasonKm =
      resolvedMode === 'playlist'
        ? 'បញ្ជីចាក់វីដេអូមេរៀនថ្នាក់ទី១២ ពេញលេញពីឆានែលអប់រំកម្ពុជា។'
        : parsedPart !== null
        ? `វីដេអូបង្រៀនថ្នាក់ទី១២ សម្រាប់មេរៀននេះ (ភាគទី ${parsedPart})។`
        : chosenPrimary.isTrustedChannel
        ? 'វីដេអូបង្រៀនថ្នាក់ទី១២ ពីឆានែលអប់រំកម្ពុជាដែលទុកចិត្តបាន សម្រាប់មេរៀននេះ។'
        : 'វីដេអូពន្យល់មេរៀនថ្នាក់ទី១២ ដែលត្រូវគ្នានឹងប្រធានបទនេះ។';

    let relevanceReasonEn =
      resolvedMode === 'playlist'
        ? 'Verified Grade 12 YouTube lesson playlist covering the series directly inside the player.'
        : parsedPart !== null
        ? `Verified Grade 12 instructional video matching Part ${parsedPart} of this lesson.`
        : chosenPrimary.isTrustedChannel
        ? 'Verified Grade 12 instructional video from a trusted Cambodian educational channel.'
        : 'Verified Grade 12 instructional video matching this lesson topic.';

    if (process.env.GEMINI_API_KEY && sortedCandidates.length > 1) {
      try {
        const ai = getGeminiClient();
        const candidateListText = sortedCandidates
          .slice(0, 7)
          .map(
            (c, idx) =>
              `${idx + 1}. id="${c.videoId}" | type=${c.isPlaylist ? 'playlist' : 'video'} | channel="${c.channelName}" | trusted=${c.isTrustedChannel} | title="${c.title}"`
          )
          .join('\n');

        const aiPick = await generateContentResilient(ai, {
          primaryModel: LITE_MODEL,
          thinkingLevel: ThinkingLevel.MINIMAL,
          contents: `Target Grade 12 Cambodian BACII Lesson:
- Subject: ${subjectId}
- Khmer Title: ${lessonTitleKm}
- English Title: ${lessonTitleEn}
- Search Type: ${resolvedMode === 'playlist' ? 'FULL LESSON PLAYLIST' : 'SINGLE VIDEO'}
- Requested Part: ${parsedPart !== null ? `ភាគ ${parsedPart} / Part ${parsedPart}` : 'Any / Full Overview'}
- Overview: ${(overviewEn || '').slice(0, 260)}

YouTube Candidate ${resolvedMode === 'playlist' ? 'Playlists' : 'Videos'}:
${candidateListText}

Task:
Pick the SINGLE best matching educational Grade 12 / BACII id from the list above (prioritize MoEYS, STARTUP, STEM, E-School Cambodia, exact lesson match, and if a specific Part number was requested strongly prefer titles containing "ភាគ ${parsedPart || ''}" or "Part ${parsedPart || ''}"; NEVER pick off-topic songs or wrong chapters).
Explain briefly in Khmer and English why this ${resolvedMode} matches.`,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                bestVideoId: { type: Type.STRING },
                relevanceReasonKm: { type: Type.STRING },
                relevanceReasonEn: { type: Type.STRING },
              },
              required: ['bestVideoId', 'relevanceReasonKm', 'relevanceReasonEn'],
            },
          },
        });

        const parsed = parseJsonSafe(aiPick.text, 'Failed to pick video');
        const matched = sortedCandidates.find((c) => c.videoId === parsed.bestVideoId);
        if (matched) {
          chosenPrimary = matched;
        }
        if (parsed.relevanceReasonKm) relevanceReasonKm = parsed.relevanceReasonKm;
        if (parsed.relevanceReasonEn) relevanceReasonEn = parsed.relevanceReasonEn;
      } catch (aiErr) {
        console.warn('Video AI ranking skipped, using top trusted verified match:', aiErr);
      }
    }

    const toVideoCandidate = (
      c: (typeof sortedCandidates)[number],
      reasonKm: string,
      reasonEn: string
    ): CachedVideoItem => ({
      videoId: c.videoId,
      ...(c.playlistId ? { playlistId: c.playlistId } : {}),
      isPlaylist: Boolean(c.isPlaylist),
      title: c.title,
      channelName: c.channelName,
      thumbnailUrl: c.thumbnailUrl,
      embedUrl: c.isPlaylist
        ? `https://www.youtube.com/embed/videoseries?list=${c.videoId}&rel=0&modestbranding=1`
        : `https://www.youtube.com/embed/${c.videoId}?rel=0&modestbranding=1`,
      isTrustedChannel: c.isTrustedChannel,
      relevanceReasonKm: reasonKm,
      relevanceReasonEn: reasonEn,
    });

    const primaryVideo = toVideoCandidate(chosenPrimary, relevanceReasonKm, relevanceReasonEn);
    const alternatives = sortedCandidates
      .filter((c) => c.videoId !== chosenPrimary.videoId)
      .slice(0, 3)
      .map((c) =>
        toVideoCandidate(
          c,
          c.isPlaylist
            ? 'បញ្ជីចាក់ជម្រើសផ្សេងទៀតសម្រាប់មេរៀននេះ'
            : c.isTrustedChannel
            ? 'ជម្រើសបន្ថែមពីឆានែលអប់រំកម្ពុជា'
            : 'ជម្រើសវីដេអូបង្រៀនពាក់ព័ន្ធ',
          c.isPlaylist
            ? 'Alternative Grade 12 lesson playlist'
            : c.isTrustedChannel
            ? 'Alternative from a trusted Cambodian educational channel'
            : 'Alternative related lesson video'
        )
      );

    const payload: CachedLessonVideo = {
      lessonId,
      searchQuery: searchQueries[0],
      partNumber: parsedPart,
      mode: resolvedMode,
      primaryVideo,
      alternatives,
      cachedAt: new Date().toISOString(),
    };
    lessonVideoCache.set(cacheKey, payload);
    res.json(payload);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to locate lesson video.';
    console.error('Lesson video error:', message);
    res.status(500).json({ error: message });
  }
});

// 1. Warm-up Exercise Generator: Generates exactly 2 light formula exercises from selected previous lessons
app.post('/api/ai/warmup', async (req, res) => {
  try {
    const { subjectId, subjectName, lessons } = req.body as {
      subjectId: string;
      subjectName: string;
      lessons: Array<{
        id: string;
        titleKm: string;
        titleEn: string;
        formulas?: Array<{ nameEn: string; expression: string; explanationEn: string }>;
        summaryNotes?: Array<{ headingEn: string; pointsEn: string[] }>;
      }>;
    };

    if (!subjectId || !Array.isArray(lessons) || lessons.length === 0) {
      res.status(400).json({ error: 'Please select at least one previous lesson for Warm-up.' });
      return;
    }

    const ai = getGeminiClient();
    const materialContext = lessons
      .map((l) => {
        const formulasTxt = (l.formulas || [])
          .map((f) => `- ${f.nameEn}: ${f.expression} (${f.explanationEn})`)
          .join('\n');
        const notesTxt = (l.summaryNotes || [])
          .map((n) => `- ${n.headingEn}: ${n.pointsEn.join(' | ')}`)
          .join('\n');
        return `Lesson: ${l.titleEn} / ${l.titleKm}\n${formulasTxt}\n${notesTxt}`;
      })
      .join('\n\n');

    const response = await generateContentResilient(ai, {
      primaryModel: LITE_MODEL,
      thinkingLevel: ThinkingLevel.LOW,
      contents: `Subject: ${subjectName} (${subjectId})
Selected Previously Studied Materials:
${materialContext}

Task: Generate EXACTLY 2 light, cozy 15-minute warm-up exercises strictly covering formulas or key rules from the selected materials above.
FORMATTING & SYLLABUS RULES:
- ${PRECISION_AND_KATEX_RULE}
- MATH LIMITS STRICT RULE: NEVER output limits whose value is $e$ or $e^{ax}$ (such as $\\lim_{x\\to\\infty}(1+1/x)^x = e$). Only use Cambodian MoEYS BACII limit forms evaluating to $1$, $0$, or finite constants (e.g., $\\lim_{x\\to 0}\\frac{e^x-1}{x}=1$, $\\lim_{x\\to+\\infty}\\frac{x^n}{e^x}=0$, $\\lim_{x\\to-\\infty}x e^x=0$, $\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$, $\\lim_{x\\to 0}\\frac{\\ln(1+x)}{x}=1$).
- ENGLISH RULE: Focus strictly on BACII Grammar (tenses, conditionals, passive voice, reported speech, relative clauses, S-V agreement) or cloze exam items.
- Each exercise must be solvable in 3-5 minutes, provide bilingual Khmer and English text, exact 4 MCQ options (A, B, C, D), the correct option letter, and a clear concise formula-based explanation.`,
      config: {
        systemInstruction:
          'You are a Cambodian Grade 12 BACII master teacher. Strictly ground every question in the supplied formulas and lesson content—never generate random off-lesson filler. Always wrap math/science expressions in KaTeX $...$ (including formulaRef, prompts, options, explanations), verify exact fractions a/b and >=2 decimal precision X.nm, and never generate limits evaluating to e or e^{ax}. Return valid JSON matching the schema with exactly 2 items.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            exercises: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  titleKm: { type: Type.STRING },
                  titleEn: { type: Type.STRING },
                  formulaRef: { type: Type.STRING },
                  promptKm: { type: Type.STRING },
                  promptEn: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        label: { type: Type.STRING, enum: ['A', 'B', 'C', 'D'] },
                        textKm: { type: Type.STRING },
                        textEn: { type: Type.STRING },
                      },
                      required: ['label', 'textKm', 'textEn'],
                    },
                  },
                  correctLabel: { type: Type.STRING, enum: ['A', 'B', 'C', 'D'] },
                  explanationKm: { type: Type.STRING },
                  explanationEn: { type: Type.STRING },
                },
                required: [
                  'id',
                  'titleKm',
                  'titleEn',
                  'formulaRef',
                  'promptKm',
                  'promptEn',
                  'options',
                  'correctLabel',
                  'explanationKm',
                  'explanationEn',
                ],
              },
            },
          },
          required: ['exercises'],
        },
      },
    });

    const parsed = parseJsonSafe(response.text, 'Empty response from AI warm-up generator.');
    res.json({ exercises: (parsed.exercises || []).slice(0, 2) });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate warm-up exercises.';
    console.error('Warm-up AI error:', message);
    res.status(500).json({ error: message });
  }
});

// 2. Upgraded Study Exercise Generator (scans current lesson + Personal Formulas, high-rigor varied BACII problems)
app.post('/api/ai/study-exercises', async (req, res) => {
  try {
    const {
      subjectId,
      lessonTitleEn,
      lessonTitleKm,
      formulas = [],
      personalFormulas = [],
      summaryNotes = [],
      existingExercises = [],
      overviewEn = '',
      overviewKm = '',
      count = 2,
      focusFormula,
      previousStyles = [],
      previousTitles = [],
    } = req.body as {
      subjectId: string;
      lessonTitleEn: string;
      lessonTitleKm: string;
      formulas?: Array<{ nameEn: string; expression: string; explanationEn: string }>;
      personalFormulas?: Array<{ nameEn: string; latexExpression: string; meaningEn: string; howItWorksEn?: string }>;
      summaryNotes?: Array<{ headingEn: string; pointsEn: string[] }>;
      existingExercises?: Array<{ titleEn: string; promptEn: string }>;
      overviewEn?: string;
      overviewKm?: string;
      count?: number;
      focusFormula?: { nameEn: string; expression: string; explanationEn: string };
      previousStyles?: string[];
      previousTitles?: string[];
    };

    const ai = getGeminiClient();
    const desiredCount = Math.min(4, Math.max(1, Number(count)));

    // Rotate unseen question styles so consecutive generations never repeat the same solving approach
    const usedSet = new Set(previousStyles);
    let availableStyles = EXERCISE_STYLE_ROTATION.filter((s) => !usedSet.has(s.key));
    const exhaustedCycleReset = availableStyles.length < desiredCount;
    if (exhaustedCycleReset) {
      availableStyles = [...EXERCISE_STYLE_ROTATION];
    }
    // Shuffle remaining unused styles
    const shuffledStyles = [...availableStyles].sort(() => Math.random() - 0.5).slice(0, desiredCount);

    const formulaText =
      formulas.length > 0
        ? formulas.map((f) => `- [Lesson Formula] ${f.nameEn || 'Formula'}: ${f.expression || ''} (${f.explanationEn || ''})`).join('\n')
        : '- None explicitly listed';

    const personalFormulaText =
      personalFormulas.length > 0
        ? personalFormulas
            .map(
              (pf) =>
                `- [Student Personal Formula] ${pf.nameEn || 'Personal Formula'}: ${pf.latexExpression || ''} — Meaning: ${pf.meaningEn || ''} ${
                  pf.howItWorksEn ? `| Application: ${pf.howItWorksEn}` : ''
                }`
            )
            .join('\n')
        : '- No personal formulas added by student yet';

    const notesText =
      summaryNotes.length > 0
        ? summaryNotes
            .map((n: any) =>
              typeof n === 'string'
                ? `- ${n}`
                : `- ${n?.headingEn || 'Note'}: ${(Array.isArray(n?.pointsEn) ? n.pointsEn : []).slice(0, 6).join(' | ')}`
            )
            .join('\n')
        : '';

    const existingPreview =
      existingExercises.length > 0
        ? existingExercises
            .slice(0, 5)
            .map((e: any) => `* ${e?.titleEn || 'Exercise'}: ${String(e?.promptEn || '').slice(0, 120)}`)
            .join('\n')
        : '';

    const focusNote = focusFormula
      ? `\nFOCUS FORMULA PAIR MODE:
Target Formula (Official Lesson Content): ${focusFormula.nameEn} -> ${focusFormula.expression} (${focusFormula.explanationEn})
Also integrate any other compatible Official or Personal Formulas from this lesson.
Create EXACTLY 2 distinct exercises strictly centered on this Target Formula:
1) Exercise 1 (styleUsed="direct-application"): Challenging Direct-Formula BACII Problem (Medium) applying this formula directly.
2) Exercise 2 (styleUsed="critical-thinking"): Multi-Step Critical Thinking / Deduction Problem (Hard) built around this same formula.`
      : `\nASSIGNED NON-REPEATING QUESTION STYLES (use these exact style keys in "styleUsed"):
${shuffledStyles.map((s, i) => `Exercise ${i + 1}: styleUsed="${s.key}" -> ${s.label}`).join('\n')}`;

    const avoidTitlesBlock =
      previousTitles.length > 0
        ? `\nDO NOT repeat or clone these previously generated titles/scenarios:\n${previousTitles.slice(-10).map((t) => `- ${t}`).join('\n')}`
        : '';

    const response = await generateContentResilient(ai, {
      primaryModel: LITE_MODEL,
      thinkingLevel: ThinkingLevel.MINIMAL,
      timeoutMs: 25000,
      contents: `SCAN ALL FORMULAS & CONCEPTS FOR THIS LESSON:
Subject: ${subjectId}
Lesson: ${lessonTitleEn} / ${lessonTitleKm}
Overview: ${overviewEn}

1) Official Textbook Formulas (Scan all):
${formulaText}

2) Student Personal Formulas (Official Lesson Content — Equal Priority):
${personalFormulaText}

3) Key Concepts:
${notesText || overviewKm || 'Apply lesson formulas strictly.'}
${existingPreview ? `\n4) Avoid Duplicating Existing Prompts:\n${existingPreview}` : ''}
${focusNote}
${avoidTitlesBlock}

STRICT MANDATES:
- Ground 100% of every exercise strictly in the scanned formulas and Personal Formulas above.
- Authentic Grade 12 Cambodian BACII rigor with crisp, step-by-step derivations (2-5 concise steps per exercise) and verified arithmetic.
- No graph output fields here.
- ${PRECISION_AND_KATEX_RULE}
- MATH LIMITS RULE: NEVER output limits equal to $e$ or $e^{ax}$.
- Seed: ${Math.floor(Math.random() * 100000)}`,
      config: {
        systemInstruction:
          'You are a senior Cambodian MoEYS Grade 12 BACII problem author. Scan the entire lesson AND the student Personal Formulas before generating. Produce non-repetitive, challenging, calculation-verified exercises strictly bound to the supplied lesson scope. Use KaTeX $...$, keep exact simplified fractions a/b or format indivisible decimals to >=2 decimal places (X.nm), and never use limits equal to e.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            exercises: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  styleUsed: { type: Type.STRING },
                  groundedFormulas: { type: Type.ARRAY, items: { type: Type.STRING } },
                  titleKm: { type: Type.STRING },
                  titleEn: { type: Type.STRING },
                  promptKm: { type: Type.STRING },
                  promptEn: { type: Type.STRING },
                  stepsKm: { type: Type.ARRAY, items: { type: Type.STRING } },
                  stepsEn: { type: Type.ARRAY, items: { type: Type.STRING } },
                  answerKm: { type: Type.STRING },
                  answerEn: { type: Type.STRING },
                  difficulty: { type: Type.STRING, enum: ['Easy', 'Medium', 'Hard'] },
                },
                required: [
                  'styleUsed',
                  'groundedFormulas',
                  'titleKm',
                  'titleEn',
                  'promptKm',
                  'promptEn',
                  'stepsKm',
                  'stepsEn',
                  'answerKm',
                  'answerEn',
                  'difficulty',
                ],
              },
            },
          },
          required: ['exercises'],
        },
      },
    });

    const parsed = parseJsonSafe(response.text, 'Empty response from study exercise generator.');
    res.json({
      exercises: (parsed.exercises || []).slice(0, desiredCount),
      exhaustedCycleReset,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate additional exercises.';
    console.error('Study exercise AI error:', message);
    res.status(500).json({ error: message });
  }
});

// 3. Exam Generator Revolution: Scans full selected lessons (overview, formulas, personal formulas, notes, tables)
// Exact subject formats:
// - biology / chemistry / physics: 5 exercises, each with 3-5 interconnected questions (75 pts; no graphs)
// - math: 8 exercises, each with 3-4 multi-stage questions (125 pts; includes 1-2 graph questions)
// - khmer: ONLY ONE Discussion or Explanatory Essay prompt (75 pts, NO questions!)
// - english: Randomized written BACII exam grounded in selected lessons (50 pts)
app.post('/api/ai/generate-exam', async (req, res) => {
  try {
    const { subjectId, subjectNameKm, subjectNameEn, durationMinutes, lessons, khmerEssayType } = req.body as {
      subjectId: string;
      subjectNameKm: string;
      subjectNameEn: string;
      durationMinutes: number;
      khmerEssayType?: 'discussion' | 'explanatory';
      lessons: Array<{
        id: string;
        titleKm: string;
        titleEn: string;
        overviewKm?: string;
        overviewEn: string;
        formulas?: Array<{ nameEn: string; expression: string; explanationEn?: string }>;
        personalFormulas?: Array<{ nameEn: string; latexExpression: string; meaningEn?: string; howItWorksEn?: string }>;
        summaryNotes?: Array<{ headingEn: string; pointsEn: string[]; pointsKm?: string[] }>;
        referenceTables?: Array<{ titleEn: string; headers: string[]; rows: string[][] }>;
        exercises?: Array<{ titleEn: string; promptEn: string }>;
      }>;
    };

    if (!subjectId || !Array.isArray(lessons) || lessons.length === 0) {
      res.status(400).json({ error: 'Select at least one lesson to generate an examination.' });
      return;
    }

    const resolvedSubjectEn = (subjectNameEn || subjectId || 'Subject').trim();
    const resolvedSubjectKm = (subjectNameKm || resolvedSubjectEn).trim();

    const ai = getGeminiClient();
    const syllabusContext = lessons
      .map((l: any, idx: number) => {
        const fTxt = (Array.isArray(l.formulas) ? l.formulas : [])
          .map((f: any) => `${f.nameEn || 'Formula'}: ${f.expression || ''}${f.explanationEn ? ` — ${f.explanationEn}` : ''}`)
          .join('\n  * ');
        const pfTxt = (Array.isArray(l.personalFormulas) ? l.personalFormulas : [])
          .map((pf: any) => `${pf.nameEn || 'Formula'}: ${pf.latexExpression || ''}${pf.meaningEn ? ` (${pf.meaningEn})` : ''}`)
          .join('\n  * ');
        const sTxt = (Array.isArray(l.summaryNotes) ? l.summaryNotes : [])
          .slice(0, 4)
          .map((n: any) =>
            typeof n === 'string'
              ? n
              : `${n?.headingEn || 'Note'}: ${(Array.isArray(n?.pointsEn) ? n.pointsEn : []).slice(0, 4).join(' | ')}`
          )
          .join('; ');
        const tTxt = (Array.isArray(l.referenceTables) ? l.referenceTables : [])
          .slice(0, 2)
          .map((tb: any) => `${tb?.titleEn || 'Table'} (${(tb?.headers || []).join('/')}): ${(tb?.rows || []).slice(0, 3).map((r: any) => (Array.isArray(r) ? r.join('=') : String(r))).join(', ')}`)
          .join('; ');
        return `=== LESSON ${idx + 1}: "${l.titleEn}" (${l.titleKm}) ===
Overview: ${l.overviewEn || ''}
Formulas Found Across Pages:
  * ${fTxt || 'N/A'}
${pfTxt ? `Student Personal Formulas (Official Priority):\n  * ${pfTxt}` : ''}
${sTxt ? `Key Concepts: ${sTxt}` : ''}
${tTxt ? `Reference Data: ${tTxt}` : ''}`;
      })
      .join('\n\n');

    const totalPoints =
      subjectId === 'math' ? 125 : subjectId === 'khmer' ? 75 : subjectId === 'english' ? 50 : 75;
    const isScience3 = subjectId === 'biology' || subjectId === 'chemistry' || subjectId === 'physics';
    const isMath = subjectId === 'math';
    const isKhmer = subjectId === 'khmer';
    const allowExamGraphs = isMath;
    const essayMode: 'discussion' | 'explanatory' = khmerEssayType === 'explanatory' ? 'explanatory' : 'discussion';
    const randomSeed = Math.floor(Math.random() * 900000) + 100000;

    let structureInstruction = '';
    let examFormatLabelKm = '';
    let examFormatLabelEn = '';

    const graphRequirementNote =
      subjectId === 'math'
        ? `GRAPH SKETCHING REQUIREMENT (BACII Style):
- Include a "Draw graph (សង់ក្រាប)" question stage inside 1 to 2 exercises of part2MultiStage (e.g., sketching the curve $(C_f)$ of $f(x)$ in Derivate in-action or conic/curve study) AND populate a valid "graphSpec" object on those 1-2 exercises!
- For function_2d in graphSpec, write curves[].expressionJs in valid JS math using variable x (e.g. "(x*x + 3*x + 1)/(x + 1)" or "(x + 1)*Math.exp(-x)"), and include asymptotes + extrema points.`
        : '';

    if (isScience3) {
      examFormatLabelKm = 'វិញ្ញាសាវិទ្យាសាស្ត្រ៖ ៥ លំហាត់ (៣–៥ សំណួរតភ្ជាប់គ្នាក្នុងមួយលំហាត់)';
      examFormatLabelEn = 'Science Format: 5 Exercises (3–5 Interconnected Questions Each)';
      structureInstruction = `MANDATORY EXAM STRUCTURE FOR ${resolvedSubjectEn.toUpperCase()} (75 pts total):
- part1DoubleStage: MUST BE AN EMPTY ARRAY [].
- part2MultiStage: MUST CONTAIN EXACTLY 5 EXERCISES (numbered 1 to 5, total 75 points, e.g., 15 pts each).
- EVERY exercise in part2MultiStage MUST have between 3 AND 5 interconnected, progressive sub-questions in "stages" (3 <= stages.length <= 5), where later stages physically/logically build on earlier stages of the SAME problem stem!
- Scan ALL selected lessons and distribute the 5 exercises across the scanned formulas, Personal Formulas, and concepts with fresh randomized numerical/conceptual scenarios (Seed: ${randomSeed}).
- Target difficulty split across the 5 exercises: 3–4 Hard (~70%), 1 Medium (~20%), 0–1 Easy (~10%).`;
    } else if (isMath) {
      examFormatLabelKm = 'វិញ្ញាសាគណិតវិទ្យា៖ ៨ លំហាត់ (ងាយ ≥២ ដំណាក់កាល · មធ្យម/ពិបាក ៣–៥ ដំណាក់កាល)';
      examFormatLabelEn = 'Mathematics Format: 8 Exercises (Easy 2+ stages · Medium/Hard 3–5 stages)';
      structureInstruction = `MANDATORY EXAM STRUCTURE FOR MATHEMATICS (EXACTLY 8 EXERCISES, 125 pts total):
- part1DoubleStage: MUST BE AN EMPTY ARRAY [].
- part2MultiStage: MUST CONTAIN EXACTLY 8 EXERCISES (numbered 1 to 8, points summing to EXACTLY 125, e.g., 10, 15, 15, 15, 15, 15, 20, 20):
  1. Exercise 1 (Easy, 10 pts): MUST contain AT LEAST 2 sub-question stages (2 <= stages.length <= 3).
  2. Exercises 2, 3, 4 (Medium, 15 pts each): EACH MUST contain 3 to 5 interconnected sub-question stages (3 <= stages.length <= 5).
  3. Exercises 5, 6 (Hard, 15 pts each): EACH MUST contain 3 to 5 interconnected sub-question stages (3 <= stages.length <= 5).
  4. Exercises 7, 8 (Hard, 20 pts each): EACH MUST contain 3 to 5 interconnected sub-question stages (3 <= stages.length <= 5), with later stages building on earlier results!
${graphRequirementNote}
- Scan ALL selected Math lessons (including student Personal Formulas) and randomize numbers, polynomials, vectors, or probabilities so every generation is brand new (Seed: ${randomSeed}). Keep prompts and solution steps crisp so all 8 exercises generate completely without truncation.
- MATH LIMITS STRICT RULE: NEVER output limits whose value is $e$ or $e^{ax}$ (forbid $(1+1/x)^x \\to e$). Only use MoEYS limits equal to $1$, $0$, or finite values!`;
    } else if (isKhmer) {
      const typeLabelKm = essayMode === 'discussion' ? 'ប្រធានតែងសេចក្ដីបែបពិភាក្សា' : 'ប្រធានតែងសេចក្ដីបែបពន្យល់';
      const typeLabelEn = essayMode === 'discussion' ? 'Discussion Essay (ពិភាក្សា)' : 'Explanatory Essay (ពន្យល់)';
      examFormatLabelKm = `វិញ្ញាសាភាសាខ្មែរ៖ ${typeLabelKm} តែ ១ ប្រធានបទគត់ (៧៥ ពិន្ទុ · គ្មានសំណួរ)`;
      examFormatLabelEn = `Khmer Format: Single ${typeLabelEn} Topic Only (75 pts · No Questions)`;
      structureInstruction = `MANDATORY EXAM STRUCTURE FOR KHMER (75 pts total):
- part1DoubleStage: MUST BE AN EMPTY ARRAY [].
- part2MultiStage: MUST BE AN EMPTY ARRAY [] (CRITICAL: ONLY ONE ESSAY TOPIC; ZERO SUPPORTING QUESTIONS!).
- khmerEssay: REQUIRED OBJECT for "${typeLabelKm}" (${essayMode === 'discussion' ? 'must ask students to discuss/debate a thesis with thesis + antithesis + synthesis' : 'must ask students to explain/analyze a quote, proverb, or literary viewpoint with supporting evidence'}).
  * essayType: "${essayMode}"
  * essayTypeLabelKm: "${typeLabelKm}"
  * essayTypeLabelEn: "${typeLabelEn}"
  * topicPromptKm & topicPromptEn: A randomized, original Cambodian MoEYS Grade 12 BACII essay prompt grounded in the selected Khmer lessons/literary works (Seed: ${randomSeed}).
  * outlineGuideKm & outlineGuideEn: 3–4 bullet guide steps (សេចក្ដីផ្ដើម / តួសេចក្ដី / សេចក្ដីបញ្ចប់) tailored to ${essayMode}.
  * sampleKeyPointsKm & sampleKeyPointsEn: 4–5 concrete literary arguments/examples from Grade 12 Khmer curriculum.
  * essayPoints: 75.`;
    } else {
      examFormatLabelKm = 'វិញ្ញាសាភាសាអង់គ្លេស (វេយ្យាករណ៍ និងសំណេរ BACII)';
      examFormatLabelEn = 'English Format: Randomized BACII Grammar, Transformation & Reading';
      structureInstruction = `MANDATORY EXAM STRUCTURE FOR ENGLISH (50 pts total):
- part1DoubleStage: 3 double-stage written questions (stageA + stageB, total 20 pts) grounded strictly in the selected lessons.
- part2MultiStage: 3 multi-stage exercises (3 stages each, total 30 pts) testing analytical comprehension, transformations/essay/grammar strictly from the selected lessons.
- ENGLISH SYLLABUS RULE: Focus heavily on BACII Grammar (Tenses, Conditionals, Passive Voice, Reported Speech, Relative Clauses, Sentence Transformation, Error Correction, Reading/Cloze) — no multiple-choice option arrays.
- Randomize question angles and scenarios completely (Seed: ${randomSeed}).`;
    }

    const part1Schema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          number: { type: Type.INTEGER },
          difficulty: { type: Type.STRING, enum: ['Easy', 'Medium', 'Hard'] },
          points: { type: Type.NUMBER },
          sourceLessonTitle: { type: Type.STRING },
          contextKm: { type: Type.STRING },
          contextEn: { type: Type.STRING },
          stageA: {
            type: Type.OBJECT,
            properties: {
              promptKm: { type: Type.STRING },
              promptEn: { type: Type.STRING },
              explanationKm: { type: Type.STRING },
              explanationEn: { type: Type.STRING },
            },
            required: ['promptKm', 'promptEn', 'explanationKm', 'explanationEn'],
          },
          stageB: {
            type: Type.OBJECT,
            properties: {
              promptKm: { type: Type.STRING },
              promptEn: { type: Type.STRING },
              explanationKm: { type: Type.STRING },
              explanationEn: { type: Type.STRING },
            },
            required: ['promptKm', 'promptEn', 'explanationKm', 'explanationEn'],
          },
        },
        required: ['number', 'difficulty', 'points', 'sourceLessonTitle', 'contextKm', 'contextEn', 'stageA', 'stageB'],
      },
    };

    const part2Schema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          number: { type: Type.INTEGER },
          difficulty: { type: Type.STRING, enum: ['Easy', 'Medium', 'Hard'] },
          points: { type: Type.NUMBER },
          sourceLessonTitle: { type: Type.STRING },
          titleKm: { type: Type.STRING },
          titleEn: { type: Type.STRING },
          stemKm: { type: Type.STRING },
          stemEn: { type: Type.STRING },
          ...(allowExamGraphs ? { graphSpec: buildGraphSpecSchema() } : {}),
          stages: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                stageId: { type: Type.STRING },
                labelKm: { type: Type.STRING },
                labelEn: { type: Type.STRING },
                promptKm: { type: Type.STRING },
                promptEn: { type: Type.STRING },
                solutionStepKm: { type: Type.STRING },
                solutionStepEn: { type: Type.STRING },
              },
              required: [
                'stageId',
                'labelKm',
                'labelEn',
                'promptKm',
                'promptEn',
                'solutionStepKm',
                'solutionStepEn',
              ],
            },
          },
        },
        required: ['number', 'difficulty', 'points', 'sourceLessonTitle', 'titleKm', 'titleEn', 'stemKm', 'stemEn', 'stages'],
      },
    };

    const khmerEssaySchema = {
      type: Type.OBJECT,
      properties: {
        essayType: { type: Type.STRING, enum: ['discussion', 'explanatory'] },
        essayTypeLabelKm: { type: Type.STRING },
        essayTypeLabelEn: { type: Type.STRING },
        topicPromptKm: { type: Type.STRING },
        topicPromptEn: { type: Type.STRING },
        outlineGuideKm: { type: Type.ARRAY, items: { type: Type.STRING } },
        outlineGuideEn: { type: Type.ARRAY, items: { type: Type.STRING } },
        sampleKeyPointsKm: { type: Type.ARRAY, items: { type: Type.STRING } },
        sampleKeyPointsEn: { type: Type.ARRAY, items: { type: Type.STRING } },
        essayPoints: { type: Type.NUMBER },
      },
      required: [
        'essayType',
        'essayTypeLabelKm',
        'essayTypeLabelEn',
        'topicPromptKm',
        'topicPromptEn',
        'outlineGuideKm',
        'outlineGuideEn',
        'sampleKeyPointsKm',
        'sampleKeyPointsEn',
        'essayPoints',
      ],
    };

    const examSchemaProperties: Record<string, any> = isKhmer
      ? { khmerEssay: khmerEssaySchema }
      : isScience3 || isMath
      ? { part2MultiStage: part2Schema }
      : { part1DoubleStage: part1Schema, part2MultiStage: part2Schema };

    const examRequiredFields: string[] = isKhmer
      ? ['khmerEssay']
      : isScience3 || isMath
      ? ['part2MultiStage']
      : ['part1DoubleStage', 'part2MultiStage'];

    const response = await generateContentResilient(ai, {
      primaryModel: LITE_MODEL,
      thinkingLevel: ThinkingLevel.MINIMAL,
      timeoutMs: isMath ? 65000 : 45000,
      contents: `Generate an authentic Cambodian BACII (MoEYS) Written Examination Paper (printed A4 format, NO MCQ A/B/C/D options) by scanning ALL formulas and concepts found in the selected lessons below.
Subject: ${resolvedSubjectEn} (${resolvedSubjectKm})
Duration: ${durationMinutes || 90} minutes · Total Score: ${totalPoints} pts

=== SCANNED LESSON DATA ===
${syllabusContext}

${structureInstruction}

UNIVERSAL RULES:
- Ground EVERY question strictly inside the scanned selected lessons and formulas above (plus any student Personal Formulas listed). Never invent topics from unselected chapters.
- ${PRECISION_AND_KATEX_RULE}
- Keep prompts and solution steps crisp, accurate, and fast to read so the complete exam generates rapidly without truncation.`,
      config: {
        systemInstruction:
          'You are an official Cambodian Ministry of Education (MoEYS) BACII exam committee writer. Scan all provided lesson formulas and Personal Formulas rapidly and accurately, strictly follow the exact exercise/stage counts required for the subject (for Math: ALWAYS output exactly 8 exercises, with >=2 stages on Easy and 3-5 stages on Medium/Hard), verify every calculation with exact a/b fractions or >=2 decimal places (X.nm), wrap all formulas in KaTeX $...$, include valid graphSpec on 1-2 graph questions when requested, and never output limits evaluating to e.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: examSchemaProperties,
          required: examRequiredFields,
        },
      },
    });

    const parsed = parseJsonSafe(response.text, 'Empty response from exam generator.');
    const rawP1 = Array.isArray(parsed.part1DoubleStage) ? parsed.part1DoubleStage : [];
    let rawP2 = Array.isArray(parsed.part2MultiStage) ? parsed.part2MultiStage : [];

    // Enforce Math strict 8-exercise + stage-count rules (Easy >= 2, Medium/Hard 3-5)
    if (isMath) {
      const needsMathRepair =
        rawP2.length !== 8 ||
        rawP2.some((ex: any) => {
          const count = Array.isArray(ex?.stages) ? ex.stages.length : 0;
          return ex?.difficulty === 'Easy' ? count < 2 : count < 3;
        });

      if (needsMathRepair) {
        try {
          const repairResp = await generateContentResilient(ai, {
            primaryModel: LITE_MODEL,
            thinkingLevel: ThinkingLevel.LOW,
            timeoutMs: 55000,
            contents: `Fix and complete this Mathematics BACII exam paper so it STRICTLY satisfies ALL rules:
1. part2MultiStage MUST have EXACTLY 8 exercises (numbers 1..8, total 125 pts: e.g. 10, 15, 15, 15, 15, 15, 20, 20).
2. Any exercise with difficulty "Easy" MUST have AT LEAST 2 interconnected stages (2 <= stages.length <= 3).
3. Every exercise with difficulty "Medium" or "Hard" MUST have 3 to 5 interconnected stages (3 <= stages.length <= 5).
4. Ground all exercises in the selected syllabus below and keep KaTeX $...$ formatting.

Selected Syllabus Summary:
${syllabusContext.slice(0, 6000)}

Draft Exam to Repair/Complete:
${JSON.stringify({ part2MultiStage: rawP2 }).slice(0, 14000)}`,
            config: {
              systemInstruction:
                'Repair/complete the Math BACII paper so part2MultiStage has EXACTLY 8 exercises, Easy exercises have >=2 stages, and Medium/Hard exercises have 3-5 stages. Keep every math token inside KaTeX $...$.',
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: { part2MultiStage: part2Schema },
                required: ['part2MultiStage'],
              },
            },
          });
          const repairedParsed = parseJsonSafe(repairResp.text, '');
          if (Array.isArray(repairedParsed?.part2MultiStage) && repairedParsed.part2MultiStage.length >= rawP2.length) {
            rawP2 = repairedParsed.part2MultiStage;
          }
        } catch (repairErr) {
          console.warn('Math exam repair pass skipped:', repairErr instanceof Error ? repairErr.message : repairErr);
        }
      }
    }

    const p1 = (isScience3 || isMath || isKhmer ? [] : rawP1.slice(0, 5)).map((q: any, idx: number) => ({
      ...q,
      id: `p1-${idx + 1}`,
      number: idx + 1,
    }));

    const maxP2 = isMath ? 8 : isScience3 ? 5 : isKhmer ? 0 : 4;
    const p2Slice: any[] = isKhmer ? [] : rawP2.slice(0, maxP2);
    const graphPromptRe = /(?:graph|ក្រាប|សង់|sketch|curve|\(C_?f?\))/i;
    const candidateGraphs: Array<{ sanitized: any; prefersGraph: boolean }> = p2Slice.map((ex: any) => {
      const sanitized = allowExamGraphs ? sanitizeGraphSpec(ex.graphSpec) : undefined;
      if (!sanitized) return { sanitized: undefined, prefersGraph: false };
      const textBlob = [
        ex.titleKm,
        ex.titleEn,
        ex.stemKm,
        ex.stemEn,
        ...(Array.isArray(ex.stages) ? ex.stages.flatMap((s: any) => [s?.promptKm, s?.promptEn]) : []),
      ]
        .filter(Boolean)
        .join(' ');
      return { sanitized, prefersGraph: graphPromptRe.test(textBlob) };
    });
    const selectedGraphIndices = new Set<number>();
    candidateGraphs.forEach((item: { sanitized: any; prefersGraph: boolean }, idx: number) => {
      if (item.sanitized && item.prefersGraph && selectedGraphIndices.size < 2) {
        selectedGraphIndices.add(idx);
      }
    });
    candidateGraphs.forEach((item: { sanitized: any; prefersGraph: boolean }, idx: number) => {
      if (item.sanitized && selectedGraphIndices.size < 2) {
        selectedGraphIndices.add(idx);
      }
    });
    const p2 = p2Slice.map((ex: any, idx: number) => {
      const cleanGraph = selectedGraphIndices.has(idx) ? candidateGraphs[idx]?.sanitized : undefined;
      return {
        ...ex,
        id: `p2-${idx + 1}`,
        number: idx + 1,
        ...(cleanGraph ? { graphSpec: cleanGraph } : { graphSpec: undefined }),
        stages: Array.isArray(ex.stages)
          ? (isMath ? ex.stages.slice(0, 5) : isScience3 ? ex.stages.slice(0, 5) : ex.stages.slice(0, 5))
          : [],
      };
    });

    const khmerEssayObj =
      isKhmer && parsed.khmerEssay
        ? {
            ...parsed.khmerEssay,
            essayPoints: 75,
          }
        : undefined;

    const allItems = [...p1, ...p2];
    const hardCount = allItems.filter((x) => x.difficulty === 'Hard').length;
    const mediumCount = allItems.filter((x) => x.difficulty === 'Medium').length;
    const easyCount = allItems.filter((x) => x.difficulty === 'Easy').length;

    res.json({
      id: `exam-${subjectId}-${Date.now()}`,
      subjectId,
      subjectNameKm: resolvedSubjectKm,
      subjectNameEn: resolvedSubjectEn,
      durationMinutes: durationMinutes || 90,
      totalPoints,
      selectedLessonTitles: lessons.map((l) => l.titleEn),
      examFormatLabelKm,
      examFormatLabelEn,
      difficultyBreakdown: { hardCount, mediumCount, easyCount },
      part1DoubleStage: p1,
      part2MultiStage: p2,
      ...(khmerEssayObj ? { khmerEssay: khmerEssayObj } : {}),
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate BACII examination.';
    console.error('Exam AI error:', message);
    res.status(500).json({ error: message });
  }
});

// 3A-2. Khmer Essay AI Rubric Grader (Discussion / Explanatory)
app.post('/api/ai/grade-khmer-essay', async (req, res) => {
  try {
    const { essayType, topicPrompt, essayText, maxPoints = 75 } = req.body as {
      essayType: 'discussion' | 'explanatory';
      topicPrompt: string;
      essayText: string;
      maxPoints?: number;
    };

    if (!essayText || essayText.trim().length < 25) {
      res.status(400).json({ error: 'Please write or paste at least a short paragraph of your Khmer essay first.' });
      return;
    }

    const ai = getGeminiClient();
    const response = await generateContentResilient(ai, {
      primaryModel: LITE_MODEL,
      thinkingLevel: ThinkingLevel.LOW,
      contents: `Khmer BACII Essay Type: ${essayType === 'discussion' ? 'ប្រធានតែងសេចក្ដីបែបពិភាក្សា (Discussion)' : 'ប្រធានតែងសេចក្ដីបែបពន្យល់ (Explanatory)'}
Max Score: ${maxPoints}
Topic Prompt: ${topicPrompt}

Student Essay Submission:
"""
${essayText.trim().slice(0, 6000)}
"""

Task:
Evaluate the student's essay against official Cambodian MoEYS BACII Khmer Essay rubric:
1. សេចក្ដីផ្ដើម (Introduction: contextualization + quoting/stating thesis clearly)
2. តួសេចក្ដី (Body: ${essayType === 'discussion' ? 'Thesis + Antithesis + Synthesis with real Khmer literary/social examples' : 'Clear explanation + literary/historical evidence'})
3. សេចក្ដីបញ្ចប់ (Conclusion: personal reflection + summary)
4. រចនាបថ និងអក្ខរាវិរុទ្ធ (Clarity, tone, spelling)

Return an honest suggestedScore between 0 and ${maxPoints}, crisp bilingual feedbackKm and feedbackEn, 2 strengthsKm, and 2 improvementsKm.`,
      config: {
        systemInstruction:
          'You are a Cambodian MoEYS Grade 12 Khmer literature grader. Provide accurate, encouraging, concise rubric feedback and a realistic score out of maxPoints.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedScore: { type: Type.NUMBER },
            feedbackKm: { type: Type.STRING },
            feedbackEn: { type: Type.STRING },
            strengthsKm: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvementsKm: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ['suggestedScore', 'feedbackKm', 'feedbackEn', 'strengthsKm', 'improvementsKm'],
        },
      },
    });

    const parsed = parseJsonSafe(response.text, 'Empty response from Khmer essay grader.');
    const clampedScore = Math.max(0, Math.min(maxPoints, Math.round(Number(parsed.suggestedScore) || 0)));
    res.json({
      ...parsed,
      suggestedScore: clampedScore,
      maxPoints,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to evaluate Khmer essay.';
    console.error('Khmer essay grader error:', message);
    res.status(500).json({ error: message });
  }
});

// 3B. Personal Formula Parser & Explainer (inside every Study lesson)
app.post('/api/ai/personal-formula', async (req, res) => {
  try {
    const { rawText, subjectId, subjectName, lessonTitle, lessonTitleKm, lessonTitleEn } = req.body as {
      rawText: string;
      subjectId?: string;
      subjectName?: string;
      lessonTitle?: string;
      lessonTitleKm?: string;
      lessonTitleEn?: string;
    };

    if (!rawText || !rawText.trim()) {
      res.status(400).json({ error: 'Please type or paste a formula in plain text first.' });
      return;
    }

    const ai = getGeminiClient();
    const response = await generateContentResilient(ai, {
      primaryModel: LITE_MODEL,
      thinkingLevel: ThinkingLevel.LOW,
      contents: `Subject: ${subjectName || subjectId || 'general'}
Lesson: ${lessonTitle || lessonTitleEn || ''} / ${lessonTitleKm || ''}
Student Plain-Text Formula Input:
"""
${rawText.trim().slice(0, 1500)}
"""

Task:
1. Understand the student's plain-text formula/rule/equation and convert it cleanly into properly formatted display KaTeX wrapped in $$...$$ (e.g., $$PV = nRT$$ or $$\\lim_{x\\to 0}\\frac{e^x-1}{x}=1$$).
2. Provide a short bilingual title (nameKm, nameEn).
3. Briefly explain what the formula means (meaningKm, meaningEn — 1-2 crisp sentences).
4. Briefly explain how and when it works in problems (howItWorksKm, howItWorksEn — 1-2 crisp sentences).
5. List its key variables or components (symbol wrapped in $...$, meaningKm, meaningEn, optional unit).

MANDATES:
- ${PRECISION_AND_KATEX_RULE}`,
      config: {
        systemInstruction:
          'You are a concise Grade 12 Cambodian BACII tutor. Convert plain-text formulas into clean KaTeX $$...$$, identify variables accurately, wrap all variables/units in KaTeX $...$, and give brief, crystal-clear Khmer and English explanations.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            nameKm: { type: Type.STRING },
            nameEn: { type: Type.STRING },
            latexExpression: { type: Type.STRING },
            meaningKm: { type: Type.STRING },
            meaningEn: { type: Type.STRING },
            howItWorksKm: { type: Type.STRING },
            howItWorksEn: { type: Type.STRING },
            variables: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  symbol: { type: Type.STRING },
                  meaningKm: { type: Type.STRING },
                  meaningEn: { type: Type.STRING },
                  unit: { type: Type.STRING },
                },
                required: ['symbol', 'meaningKm', 'meaningEn'],
              },
            },
          },
          required: [
            'nameKm',
            'nameEn',
            'latexExpression',
            'meaningKm',
            'meaningEn',
            'howItWorksKm',
            'howItWorksEn',
            'variables',
          ],
        },
      },
    });

    const parsed = parseJsonSafe(response.text, 'Empty response from personal formula parser.');
    let expr = String(parsed.latexExpression || rawText).trim();
    if (!expr.includes('$')) {
      expr = `$$${expr}$$`;
    }
    res.json({
      ...parsed,
      latexExpression: expr,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to parse personal formula.';
    console.error('Personal Formula AI error:', message);
    res.status(500).json({ error: message });
  }
});

// 3C. Standalone Exercise Helper (independent tab before Exam — short, direct essential steps + clear answer + optional graphSpec)
app.post('/api/ai/exercise-helper', async (req, res) => {
  try {
    const { exerciseText, subjectHint } = req.body as {
      exerciseText: string;
      subjectHint?: string;
    };

    if (!exerciseText || !exerciseText.trim()) {
      res.status(400).json({ error: 'Please type or paste an exercise to solve.' });
      return;
    }

    const ai = getGeminiClient();
    const response = await generateContentResilient(ai, {
      primaryModel: LITE_MODEL,
      thinkingLevel: ThinkingLevel.LOW,
      timeoutMs: 45000,
      contents: `Subject Hint: ${subjectHint && subjectHint !== 'auto' ? subjectHint : 'Auto-detect'}
Exercise pasted by student:
"""
${exerciseText.trim().slice(0, 3500)}
"""

Task:
Solve this exercise directly and accurately for a Grade 12 student.
STRICT STYLE & GRAPH RULES:
- Keep the solution VERY SHORT and STRAIGHTFORWARD — NO long paragraphs, NO filler, NO unnecessary commentary.
- Provide 2 to 5 concise essential steps (essentialStepsKm, essentialStepsEn) showing only the key substitution, transformation, or rule needed.
- Provide a crystal-clear final answer (finalAnswerKm, finalAnswerEn).
- ${PRECISION_AND_KATEX_RULE}
- GRAPH DRAWING RULE: ONLY for Mathematics exercises that explicitly ask to draw/sketch a graph (ក្រាប / $f(x)$ curve / asymptotes), populate "graphSpec" accurately using valid JS math expressions in curves (e.g. "(x*x+3*x+1)/(x+1)", "(x+1)*Math.exp(-x)") and asymptotes/points. NEVER generate graphSpec for Physics or Chemistry problems. If the problem is not a Math problem asking to sketch a graph, omit "graphSpec".`,
      config: {
        systemInstruction:
          'You are a fast, exact, straight-to-the-point Grade 12 BACII problem solver. Perform double-checked arithmetic/algebra: keep exact simplified fractions a/b exact when appropriate, and format any indivisible decimal ratio as at least 2 decimal places (X.nm). Output only essential steps (2-5 short bullet steps) and the clear final answer in Khmer and English with all math formatted in KaTeX $...$. Include graphSpec ONLY when a Math problem asks to draw a function graph.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detectedTopicKm: { type: Type.STRING },
            detectedTopicEn: { type: Type.STRING },
            essentialStepsKm: { type: Type.ARRAY, items: { type: Type.STRING } },
            essentialStepsEn: { type: Type.ARRAY, items: { type: Type.STRING } },
            finalAnswerKm: { type: Type.STRING },
            finalAnswerEn: { type: Type.STRING },
            graphSpec: buildGraphSpecSchema(),
          },
          required: [
            'detectedTopicKm',
            'detectedTopicEn',
            'essentialStepsKm',
            'essentialStepsEn',
            'finalAnswerKm',
            'finalAnswerEn',
          ],
        },
      },
    });

    const parsed = parseJsonSafe(response.text, 'Empty response from exercise helper.');
    const isMathTopic =
      !/physics|រូប|chemistry|គីមី|biology|ជីវ|khmer|ខ្មែរ|english|អង់គ្លេស|thermo|isotherm|isobar|adiabatic|titration|kinetics|rlc|impedance|adn|dna|arnm/i.test(
        `${exerciseText} ${subjectHint || ''} ${parsed.detectedTopicEn || ''}`
      );
    const cleanGraph = isMathTopic ? sanitizeGraphSpec(parsed.graphSpec) : undefined;
    res.json({
      detectedTopicKm: parsed.detectedTopicKm,
      detectedTopicEn: parsed.detectedTopicEn,
      essentialStepsKm: parsed.essentialStepsKm,
      essentialStepsEn: parsed.essentialStepsEn,
      finalAnswerKm: parsed.finalAnswerKm,
      finalAnswerEn: parsed.finalAnswerEn,
      ...(cleanGraph ? { graphSpec: cleanGraph } : {}),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to solve exercise.';
    console.error('Exercise Helper AI error:', message);
    res.status(500).json({ error: message });
  }
});

// 4. Library File Upload & Lesson Extraction (preserves original files cleanly)
app.post('/api/library/upload', upload.single('file'), async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      res.status(400).json({ error: 'No file uploaded.' });
      return;
    }

    const subjectId = String(req.body.subjectId || 'math');
    const integrationMode = String(req.body.integrationMode || 'separate_lesson');
    const targetLessonId = String(req.body.targetLessonId || '');
    const customTitle = String(req.body.title || file.originalname);

    const safeName = `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const destPath = path.join(uploadsDir, safeName);
    fs.writeFileSync(destPath, file.buffer);
    const localFileUrl = `/uploads/${safeName}`;

    let extracted = {
      titleKm: customTitle,
      titleEn: customTitle,
      notesKm: `ឯកសារបន្ថែម៖ ${file.originalname}`,
      notesEn: `Uploaded study material: ${file.originalname}`,
      extractedSummary: `Uploaded ${file.originalname} (${Math.round(file.size / 1024)} KB) for ${subjectId}.`,
      formulas: [] as Array<{ id: string; nameKm: string; nameEn: string; expression: string; explanationKm: string; explanationEn: string; sourcePage: string }>,
      exercises: [] as Array<{ id: string; titleKm: string; titleEn: string; promptKm: string; promptEn: string; stepsKm: string[]; stepsEn: string[]; answerKm: string; answerEn: string; difficulty: 'Easy' | 'Medium' | 'Hard'; sourcePage: string; isOriginalFromPdf: boolean }>,
    };

    if (process.env.GEMINI_API_KEY && integrationMode !== 'reference_only') {
      try {
        const ai = getGeminiClient();
        const isBinarySupported =
          file.mimetype === 'application/pdf' || file.mimetype.startsWith('image/');
        const parts: any[] = [];
        if (isBinarySupported && file.size <= 12 * 1024 * 1024) {
          parts.push({
            inlineData: {
              mimeType: file.mimetype,
              data: file.buffer.toString('base64'),
            },
          });
        } else {
          const textSnippet = file.buffer.toString('utf8').slice(0, 24000);
          parts.push({ text: `File Content (${file.originalname}):\n${textSnippet}` });
        }

        parts.push({
          text: `Extract structured Grade 12 study notes, formulas, and exercises from this uploaded ${subjectId} file ("${customTitle}"). Keep everything faithful to the uploaded file without inventing unstated formulas.\n\n${PRECISION_AND_KATEX_RULE}`,
        });

        const aiResp = await generateContentResilient(ai, {
          thinkingLevel: ThinkingLevel.MINIMAL,
          contents: { parts },
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                titleKm: { type: Type.STRING },
                titleEn: { type: Type.STRING },
                notesKm: { type: Type.STRING },
                notesEn: { type: Type.STRING },
                extractedSummary: { type: Type.STRING },
                formulas: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      nameKm: { type: Type.STRING },
                      nameEn: { type: Type.STRING },
                      expression: { type: Type.STRING },
                      explanationKm: { type: Type.STRING },
                      explanationEn: { type: Type.STRING },
                    },
                    required: ['nameKm', 'nameEn', 'expression', 'explanationKm', 'explanationEn'],
                  },
                },
                exercises: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      titleKm: { type: Type.STRING },
                      titleEn: { type: Type.STRING },
                      promptKm: { type: Type.STRING },
                      promptEn: { type: Type.STRING },
                      stepsKm: { type: Type.ARRAY, items: { type: Type.STRING } },
                      stepsEn: { type: Type.ARRAY, items: { type: Type.STRING } },
                      answerKm: { type: Type.STRING },
                      answerEn: { type: Type.STRING },
                      difficulty: { type: Type.STRING, enum: ['Easy', 'Medium', 'Hard'] },
                    },
                    required: ['titleKm', 'titleEn', 'promptKm', 'promptEn', 'stepsKm', 'stepsEn', 'answerKm', 'answerEn', 'difficulty'],
                  },
                },
              },
              required: ['titleKm', 'titleEn', 'notesKm', 'notesEn', 'extractedSummary', 'formulas', 'exercises'],
            },
          },
        });

        const parsed = parseJsonSafe(aiResp.text, 'Failed to parse extraction');
        extracted = {
          titleKm: parsed.titleKm || customTitle,
          titleEn: parsed.titleEn || customTitle,
          notesKm: parsed.notesKm || extracted.notesKm,
          notesEn: parsed.notesEn || extracted.notesEn,
          extractedSummary: parsed.extractedSummary || extracted.extractedSummary,
          formulas: (parsed.formulas || []).map((f: any, idx: number) => ({
            ...f,
            id: `up-f-${Date.now()}-${idx}`,
            sourcePage: file.originalname,
          })),
          exercises: (parsed.exercises || []).map((ex: any, idx: number) => ({
            ...ex,
            id: `up-ex-${Date.now()}-${idx}`,
            sourcePage: file.originalname,
            isOriginalFromPdf: false,
          })),
        };
      } catch (aiErr) {
        console.warn('Library file AI extraction skipped/failed, keeping file metadata intact:', aiErr);
      }
    }

    res.json({
      fileUrl: localFileUrl,
      fileName: file.originalname,
      mimeType: file.mimetype,
      fileSize: file.size,
      subjectId,
      integrationMode,
      targetLessonId,
      extracted,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'File upload failed.';
    console.error('Upload error:', message);
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Study Master server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
