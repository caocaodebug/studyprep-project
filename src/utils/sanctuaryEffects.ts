import { SubjectId } from '../types';

export interface StudySaveSlot {
  slotIndex: 1 | 2 | 3 | 4;
  subjectId: SubjectId;
  lessonId?: string;
  lessonTitleKm: string;
  lessonTitleEn: string;
  formulaIndex: number;
  portal: 'bacii' | 'study-room';
  updatedAt: string;
}

export interface SanctuaryPrefs {
  mistOpacity: number; // 0.25 .. 1.0
  windSpeed: number; // 0.5 .. 2.0
  chimesEnabled: boolean;
  motion?: 'full' | 'reduced';
  glassBlur?: boolean;
}

const SLOTS_KEY = 'study_master_save_slots_v1';
const INTENTION_KEY = 'study_master_intention_v1';
const PREFS_KEY = 'study_master_sanctuary_prefs_v1';

export const MOTTO_POOL: Array<{ km: string; en: string; katex: string }> = [
  {
    km: 'ការតស៊ូថ្ងៃនេះ គឺជាមូលដ្ឋានគ្រឹះនៃនិទ្ទេស A ថ្ងៃស្អែក៖',
    en: 'Steady effort compounds over time:',
    katex: '$\\lim_{t \\to \\infty} \\text{Effort}(t) = \\text{Grade A}$',
  },
  {
    km: 'រាល់ការរៀនសូត្រប្រកបដោយស្មារតីនឹងបង្កើតសន្ទុះវិជ្ជមាន៖',
    en: 'Consistent focus turns energy into mastery:',
    katex: '$\\Delta G < 0 \\implies \\text{Spontaneous Progress}$',
  },
  {
    km: 'ពន្លឺនៃការយល់ដឹងគឺជាថាមពលនៃអនាគត៖',
    en: 'Small daily clarity scales exponentially:',
    katex: '$E = mc^2 \\cdot \\text{Consistency}$',
  },
  {
    km: 'ស្វែងយល់ពីលំហាត់មួយជំហានម្តងៗដោយភាពស្ងប់ស្ងាត់៖',
    en: 'Solve one step clearly, and the rest follows:',
    katex: '$\\int_{0}^{T} \\text{Focus}\\,dt = \\text{Confidence}$',
  },
  {
    km: 'សមភាពអឺឡែររំលឹកថាភាពស្រស់ស្អាតកើតពីភាពច្បាស់លាស់៖',
    en: 'Elegance emerges when fundamental rules align:',
    katex: '$e^{i\\pi} + 1 = 0$',
  },
];

export function getSaveSlots(): StudySaveSlot[] {
  try {
    const raw = localStorage.getItem(SLOTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function upsertActiveSaveSlot(
  slot: Omit<StudySaveSlot, 'slotIndex' | 'updatedAt'>,
  slotIndex: 1 | 2 | 3 | 4 = 1
): StudySaveSlot[] {
  const existing = getSaveSlots().filter((s) => s.slotIndex !== slotIndex);
  const nextSlot: StudySaveSlot = {
    ...slot,
    slotIndex,
    updatedAt: new Date().toISOString(),
  };
  const next = [nextSlot, ...existing].sort((a, b) => a.slotIndex - b.slotIndex);
  try {
    localStorage.setItem(SLOTS_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

export function copySaveSlotToNextEmpty(sourceSlotIndex: 1 | 2 | 3 | 4): StudySaveSlot[] {
  const slots = getSaveSlots();
  const src = slots.find((s) => s.slotIndex === sourceSlotIndex);
  if (!src) return slots;
  const used = new Set(slots.map((s) => s.slotIndex));
  const freeIndex = ([2, 3, 4] as const).find((idx) => !used.has(idx));
  if (!freeIndex) return slots;
  return upsertActiveSaveSlot(
    {
      subjectId: src.subjectId,
      lessonId: src.lessonId,
      lessonTitleKm: src.lessonTitleKm,
      lessonTitleEn: src.lessonTitleEn,
      formulaIndex: src.formulaIndex,
      portal: src.portal,
    },
    freeIndex
  );
}

export function deleteSaveSlot(slotIndex: 1 | 2 | 3 | 4): StudySaveSlot[] {
  const next = getSaveSlots().filter((s) => s.slotIndex !== slotIndex);
  try {
    localStorage.setItem(SLOTS_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

export function getStudyIntention(): { text: string; mottoIdx: number } {
  try {
    const raw = localStorage.getItem(INTENTION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        text: typeof parsed.text === 'string' ? parsed.text : '',
        mottoIdx: typeof parsed.mottoIdx === 'number' ? parsed.mottoIdx : 0,
      };
    }
  } catch {}
  return { text: '', mottoIdx: 0 };
}

export function saveStudyIntention(text: string, mottoIdx: number) {
  try {
    localStorage.setItem(INTENTION_KEY, JSON.stringify({ text, mottoIdx }));
  } catch {}
}

export function getSanctuaryPrefs(): SanctuaryPrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        mistOpacity: typeof p.mistOpacity === 'number' ? p.mistOpacity : 0.72,
        windSpeed: typeof p.windSpeed === 'number' ? p.windSpeed : 1,
        chimesEnabled: typeof p.chimesEnabled === 'boolean' ? p.chimesEnabled : true,
        motion: p.motion === 'reduced' ? 'reduced' : 'full',
        glassBlur: typeof p.glassBlur === 'boolean' ? p.glassBlur : true,
      };
    }
  } catch {}
  return { mistOpacity: 0.72, windSpeed: 1, chimesEnabled: true, motion: 'full', glassBlur: true };
}

export function applyAtmosphereVars(prefs: SanctuaryPrefs) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--mist-opacity', String(prefs.mistOpacity));
  root.style.setProperty('--wind-speed', String(prefs.windSpeed));
  root.setAttribute('data-motion', prefs.motion === 'reduced' ? 'reduced' : 'full');
  root.classList.toggle('low-fx', prefs.glassBlur === false);
}

export function saveSanctuaryPrefs(partial: Partial<SanctuaryPrefs>): SanctuaryPrefs {
  const next = { ...getSanctuaryPrefs(), ...partial };
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
  } catch {}
  applyAtmosphereVars(next);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('sanctuary-prefs-changed', { detail: next }));
  }
  return next;
}

let chimeCtx: AudioContext | null = null;

export function playSanctuaryChime(kind: 'launch' | 'complete' | 'tick' | 'tab') {
  const prefs = getSanctuaryPrefs();
  if (!prefs.chimesEnabled) return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!chimeCtx) {
      chimeCtx = new AudioCtx();
    }
    if (chimeCtx.state === 'suspended') {
      void chimeCtx.resume();
    }
    const now = chimeCtx.currentTime;
    const notes =
      kind === 'launch'
        ? [523.25, 659.25, 783.99]
        : kind === 'complete'
        ? [587.33, 783.99, 987.77]
        : kind === 'tab'
        ? [659.25]
        : [523.25];

    notes.forEach((freq, idx) => {
      if (!chimeCtx) return;
      const osc = chimeCtx.createOscillator();
      const gain = chimeCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.055);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.34);
      osc.connect(gain);
      gain.connect(chimeCtx.destination);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.36);
    });
  } catch {}
}
