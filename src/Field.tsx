'use client';

/**
 * The living dot field: an 11 px dot matrix in four tiers moved by two slow
 * sine waves, fixed behind the whole page (the landing page and every slide
 * of the pitch deck). The page tells it which *scene* is in front (a slide,
 * or the landing section in view) and the field eases into that scene's mood
 * (brightness, tone) over about a second.
 *
 * Effects are read from the scene's DOM, so each drawing places its own:
 *   data-field="focus"   dims the field in a soft ellipse behind the element (legibility)
 *   data-field="word"    draws the element's text in dots (the title wordmark)
 *   data-field="infect"  hot specks spreading from the element (data-field-size: share of the screen diagonal)
 *   data-field="tone"    a front that recolours the whole field from the element: data-field-tone="red|green"
 *   data-field="pulse"   a ripple from the element: data-field-tone="life|rot"
 * plus data-field-step (the build step that arms it), data-field-at (ms after
 * that) and data-field-every (repeat period, ms). Anchors that are not
 * rendered (display: none) are skipped. A page can also dispatch FIELD_EVENT
 * on window for a one-off tone front or ripple (fieldEvent()).
 *
 * Tone: green is the landing page's forest; red is a deep blood red for the
 * hacks and every MONSTER moment. The ground and all four tiers follow it.
 *
 * Cost control: one canvas; separable waves (one sine per column, row and
 * diagonal, not per dot); the bitmap capped at 2x device pixels; 30 fps on
 * small or touch screens and a lower rate where a scene asks for it; no
 * drawing in hidden tabs. With reduced motion it paints still frames of each
 * scene's final state, and colours switch at once.
 */
import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

export const FIELD_EVENT = 'autopsy:field';

export type FieldEventDetail =
  | { kind: 'tone'; tone: 'red' | 'green'; x: number; y: number; speed?: number }
  | { kind: 'ripple'; tone: 'life' | 'rot'; x: number; y: number };

/** Ask the field for a front (speed in px per ms) or a ripple centred on an element. */
export function fieldEvent(
  element: Element | null,
  detail: { kind: 'tone'; tone: 'red' | 'green'; speed?: number } | { kind: 'ripple'; tone: 'life' | 'rot' },
) {
  if (!element) return;
  const box = element.getBoundingClientRect();
  window.dispatchEvent(
    new CustomEvent<FieldEventDetail>(FIELD_EVENT, {
      detail: { ...detail, x: box.left + box.width / 2, y: box.top + box.height / 2 } as FieldEventDetail,
    }),
  );
}

/**
 * Flush the field red when a replay terminal inside `ref` reaches a MONSTER verdict, and let the
 * green return `hold` ms later. `active` says whether the terminal is the scene in front.
 */
export function useVerdictFlash(ref: RefObject<HTMLElement | null>, active: () => boolean, hold = 2600) {
  const activeRef = useRef(active);
  activeRef.current = active;
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let timer = 0;
    const read = () => host.querySelector('.lamps-verdict')?.getAttribute('data-verdict') ?? null;
    let was = read();
    const watcher = new MutationObserver(() => {
      const now = read();
      if (now === was) return;
      was = now;
      if (now !== 'MONSTER' || !activeRef.current()) return;
      // Fast: the front starts behind the terminal and should be seen at once.
      fieldEvent(host, { kind: 'tone', tone: 'red', speed: 2.6 });
      window.clearTimeout(timer);
      timer = window.setTimeout(() => fieldEvent(host, { kind: 'tone', tone: 'green', speed: 1.6 }), hold);
    });
    watcher.observe(host, { subtree: true, attributes: true, attributeFilter: ['data-verdict'] });
    return () => {
      watcher.disconnect();
      window.clearTimeout(timer);
    };
  }, [ref, hold]);
}

export interface FieldMood {
  /** Brightness of the waves, 0–1. */
  level: number;
  /** 0 forest, 1 blood red, on arrival. */
  tone: number;
  /** Frame-rate cap for calm scenes (default 60; 30 on small or touch screens either way). */
  fps?: number;
}

export interface FieldScene {
  /** Selector of the element whose data-field anchors are live. */
  scope: string;
  mood: FieldMood;
  /** Changes on every arrival in the scene. */
  visit: number | string;
  /** Build step (the deck's fragments); 0 when there are none. */
  step?: number;
  /** performance.now() when the scene's clock started, if before this arrival (its drawing is already playing). */
  since?: number;
  /** The scene has played before: its one-off tone changes and pulses are not replayed; their end state applies at once. */
  settled?: boolean;
}

type Rgb = readonly [number, number, number];
const hex = (value: string): Rgb => [
  Number.parseInt(value.slice(1, 3), 16),
  Number.parseInt(value.slice(3, 5), 16),
  Number.parseInt(value.slice(5, 7), 16),
];

const GREEN = { ground: hex('#14281d'), tiers: ['#2a4e37', '#447654', '#68ac7b', '#b0e6bc'].map(hex), hot: hex('#f4978e') };
// Cream text on #2a0f12 is 14.6:1; the muted copy colour (#d4b3ae) 9.4:1.
const RED = { ground: hex('#2a0f12'), tiers: ['#501a20', '#7d272e', '#b33d43', '#ea7a75'].map(hex), hot: hex('#ffa79c') };
const WORD = ['#b0e6bc', '#ebe9dc'];

const mix = (a: Rgb, b: Rgb, t: number) =>
  `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)} ${Math.round(a[1] + (b[1] - a[1]) * t)} ${Math.round(a[2] + (b[2] - a[2]) * t)})`;

interface Palette {
  ground: string;
  tiers: string[];
  hot: string;
}

function palette(t: number): Palette {
  return {
    ground: mix(GREEN.ground, RED.ground, t),
    tiers: GREEN.tiers.map((g, i) => mix(g, RED.tiers[i]!, t)),
    hot: mix(GREEN.hot, RED.hot, t),
  };
}

const RIPPLE_SPEED = 0.32; // px per ms
const RIPPLE_BAND = 20;
const FRONT_SPEED = 1.1; // px per ms: across a 1080p screen in about 2 s
const FRONT_BAND = 34;
const INFECT_GROW = 2600;
const STILL_TIME = 2600;

interface Ripple {
  x: number;
  y: number;
  born: number;
  rot: boolean;
  reach: number;
}

interface Source {
  key: string;
  x: number;
  y: number;
  born: number;
  size: number;
  strength: number;
  target: number;
}

interface Front {
  x: number;
  y: number;
  born: number;
  to: number;
  /** px per ms */
  speed: number;
}

interface Scheduled {
  el: Element;
  kind: 'tone' | 'pulse';
  tone: string;
  step: number;
  at: number;
  every: number;
  /** Occurrences already fired in this visit. */
  fired: number;
}

export interface FieldProps {
  scene: FieldScene;
  /** Told when the field turns red or back to green, so the page chrome can follow. */
  onTone?: (red: boolean) => void;
  className?: string;
  /** The page scrolls over the field: keep text dimming and specks on their elements. */
  follow?: boolean;
  /** Small ripples under the mouse, as on the landing hero. */
  pointer?: boolean;
}

export function Field({ scene, onTone, className, follow = false, pointer = false }: FieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const api = useRef<{ update: (scene: FieldScene) => void } | null>(null);
  const toneRef = useRef(onTone);
  toneRef.current = onTone;
  const options = useRef({ follow, pointer });
  options.current = { follow, pointer };

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d', { alpha: false });
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarse = window.matchMedia('(pointer: coarse)');
    let width = 0;
    let height = 0;
    let spacing = 11;
    let dot = 2;
    let cols = 0;
    let rows = 0;
    let frameGap = 1000 / 60;
    let dim = new Float32Array(0);
    let dimTarget = new Float32Array(0);
    let boost = new Float32Array(0);
    let rotBand = new Uint8Array(0);
    let seed = new Float32Array(0);
    let word = new Uint8Array(0);
    let wordDelay = new Float32Array(0);
    let colWave = new Float32Array(0);
    let rowWave = new Float32Array(0);
    let diagWave = new Float32Array(0);
    let buckets: Int32Array[] = [];
    const counts = new Int32Array(16);

    let mood: FieldMood = { level: 1, tone: 0 };
    let scope = '';
    let currentStep = 0;
    const stepAt: number[] = [];
    let level = mood.level;
    let tone = 0;
    let toneTarget = 0;
    let reportedRed: boolean | null = null;
    let front: Front | null = null;
    let wordOn = false;
    let wordAt = 0;
    let sources: Source[] = [];
    let scheduled: Scheduled[] = [];
    const ripples: Ripple[] = [];
    let raf = 0;
    let last = 0;
    let lastFrame = performance.now();

    const report = () => {
      const red = (front ? front.to : toneTarget) > 0.5;
      if (red !== reportedRed) {
        reportedRed = red;
        toneRef.current?.(red);
      }
    };

    const scopeElement = () => (scope ? document.querySelector(scope) : null);
    // Rendered anchors only: a diagram may carry a hidden variant for another screen shape.
    const anchors = (kind: string) =>
      Array.from(scopeElement()?.querySelectorAll(`[data-field="${kind}"]`) ?? []).filter((el) => el.getClientRects().length > 0);
    const centre = (el: Element) => {
      const box = el.getBoundingClientRect();
      return { x: box.left + box.width / 2, y: box.top + box.height / 2, box };
    };
    const num = (el: Element, name: string, fallback: number) => {
      const value = Number(el.getAttribute(`data-field-${name}`));
      return Number.isFinite(value) && el.hasAttribute(`data-field-${name}`) ? value : fallback;
    };

    /** Dims behind the slide's text: 0.32 inside each ellipse, easing to 1 outside. */
    const measureFocus = () => {
      if (dimTarget.length === cols * rows) dimTarget.fill(1);
      else dimTarget = new Float32Array(cols * rows).fill(1);
      for (const el of anchors('focus')) {
        const { x: cx, y: cy, box } = centre(el);
        if (box.width === 0) continue;
        const rx = Math.max(box.width / 2 + 60, 120);
        const ry = Math.max(box.height / 2 + 50, 80);
        // Only dots within the ellipse's reach (1.3 radii) are dimmed; the rest stay at 1.
        const r0 = Math.max(0, Math.floor((cy - ry * 1.3) / spacing));
        const r1 = Math.min(rows - 1, Math.ceil((cy + ry * 1.3) / spacing));
        const c0 = Math.max(0, Math.floor((cx - rx * 1.3) / spacing));
        const c1 = Math.min(cols - 1, Math.ceil((cx + rx * 1.3) / spacing));
        for (let r = r0; r <= r1; r++) {
          const dy = (r * spacing + spacing / 2 - cy) / ry;
          for (let c = c0; c <= c1; c++) {
            const dx = (c * spacing + spacing / 2 - cx) / rx;
            const t = Math.min(1, Math.max(0, (Math.sqrt(dx * dx + dy * dy) - 0.8) / 0.5));
            const i = r * cols + c;
            dimTarget[i] = Math.min(dimTarget[i]!, 0.32 + 0.68 * t * t * (3 - 2 * t));
          }
        }
      }
    };

    /** The wordmark: the element's text rendered at one pixel per dot; a dot is lit where the glyphs cover it. */
    const measureWord = (keepForFade = false) => {
      const el = anchors('word')[0] as HTMLElement | undefined;
      // Leaving the title, the old mask stays so the word can dissolve where it stood.
      if (!el && keepForFade && word.length === cols * rows) return;
      word = new Uint8Array(cols * rows);
      wordDelay = new Float32Array(cols * rows);
      document.documentElement.toggleAttribute('data-pitch-wordmark', false);
      if (!el || cols === 0) return;
      const box = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      const size = Number.parseFloat(style.fontSize);
      // Below about nine dots of cap height the word would not read; the real text stays visible then.
      if (!(size * 0.7 >= spacing * 9) || box.width === 0) return;
      const mask = document.createElement('canvas');
      mask.width = cols;
      mask.height = rows;
      const m = mask.getContext('2d', { willReadFrequently: true });
      if (!m) return;
      m.scale(1 / spacing, 1 / spacing);
      m.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
      if ('letterSpacing' in m)
        (m as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
      m.textAlign = 'center';
      m.textBaseline = 'middle';
      m.fillStyle = '#fff';
      m.fillText(el.textContent ?? '', box.left + box.width / 2, box.top + box.height / 2 + size * 0.04);
      const pixels = m.getImageData(0, 0, cols, rows).data;
      let lit = 0;
      for (let i = 0; i < cols * rows; i++) {
        if (pixels[i * 4 + 3]! > 110) {
          word[i] = 1;
          lit++;
          const c = i % cols;
          const x = c * spacing;
          wordDelay[i] = 120 + Math.max(0, Math.min(1, (x - box.left) / box.width)) * 760 + seed[i]! * 260;
        }
      }
      if (lit > 0) document.documentElement.toggleAttribute('data-pitch-wordmark', true);
    };

    const measureAll = (keepWord = false) => {
      measureFocus();
      measureWord(keepWord);
      // Infection sources follow their elements when the layout moves.
      for (const el of anchors('infect')) {
        const key = el.getAttribute('data-field-key') ?? '';
        const source = sources.find((s) => s.key === `${scope}:${key}`);
        if (source) Object.assign(source, centre(el));
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const stage = document.querySelector('.pitch-stage');
      const stageWidth = stage?.getBoundingClientRect().width || width;
      spacing = Math.min(12, Math.max(8, Math.round(stageWidth / 175)));
      dot = spacing >= 10 ? 2 : 1.6;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / spacing);
      rows = Math.ceil(height / spacing);
      const n = cols * rows;
      boost = new Float32Array(n);
      rotBand = new Uint8Array(n);
      seed = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const h = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
        seed[i] = h - Math.floor(h);
      }
      colWave = new Float32Array(cols);
      rowWave = new Float32Array(rows);
      diagWave = new Float32Array(cols + rows);
      buckets = Array.from({ length: 16 }, () => new Int32Array(n));
      setFrameGap();
      measureAll();
      dim = Float32Array.from(dimTarget);
      paintNow();
    };

    function setFrameGap() {
      const cap = width < 768 || coarse.matches ? 30 : 60;
      frameGap = 1000 / Math.min(cap, mood.fps ?? 60);
    }

    const startFront = (x: number, y: number, to: number, now: number, speed = FRONT_SPEED) => {
      if (front) {
        tone = front.to;
        if (front.to === 0) clearSources();
      }
      toneTarget = to;
      if (reduce.matches || Math.abs(tone - to) < 0.01) {
        tone = to;
        front = null;
        if (to === 0) clearSources();
      } else {
        front = { x, y, born: now, to, speed };
      }
      report();
    };

    const clearSources = () => {
      sources = [];
    };

    const ripple = (x: number, y: number, rot: boolean, now: number, reach = Math.hypot(width, height) * 0.55) => {
      if (reduce.matches) return;
      if (ripples.length >= 8) ripples.shift();
      ripples.push({ x, y, born: now, rot, reach });
    };

    /** The slide's infection sources for the current step: new ones grow, removed ones fade. */
    const syncSources = (now: number) => {
      const wanted = new Set<string>();
      for (const el of anchors('infect')) {
        if (num(el, 'step', 0) > currentStep) continue;
        const key = `${scope}:${el.getAttribute('data-field-key') ?? ''}`;
        wanted.add(key);
        if (sources.some((s) => s.key === key)) {
          const s = sources.find((x) => x.key === key)!;
          s.target = 1;
          continue;
        }
        const { x, y } = centre(el);
        const delay = num(el, 'at', 0);
        sources.push({ key, x, y, born: now + delay, size: num(el, 'size', 0.3), strength: 0, target: 1 });
      }
      for (const s of sources) if (s.key.startsWith(`${scope}:`) && !wanted.has(s.key)) s.target = 0;
    };

    const enter = (next: FieldScene, now: number) => {
      const previousTone = toneTarget;
      scope = next.scope;
      mood = next.mood;
      setFrameGap();
      const since = Math.min(now, next.since ?? now);
      stepAt.length = 0;
      for (let k = 0; k <= currentStep; k++) stepAt[k] = since;
      if (front) {
        tone = front.to;
        if (front.to === 0) clearSources();
        front = null;
      }
      toneTarget = mood.tone;
      // Landing adaptation: scene changes sweep across the field, not just fade.
      if (previousTone !== toneTarget && !reduce.matches) {
        front = { x: width * .5, y: height * .5, born: now, to: toneTarget, speed: FRONT_SPEED };
      }
      if (reduce.matches) tone = toneTarget;
      // Infection lingers into the next slide only if it is still red there; otherwise it fades.
      for (const s of sources) if (!s.key.startsWith(`${scope}:`) && toneTarget === 0) s.target = 0;
      ripples.length = 0;
      scheduled = [];
      for (const kind of ['tone', 'pulse'] as const) {
        for (const el of anchors(kind)) {
          scheduled.push({
            el,
            kind,
            tone: el.getAttribute('data-field-tone') ?? '',
            step: num(el, 'step', 0),
            at: num(el, 'at', 0),
            every: num(el, 'every', 0),
            fired: 0,
          });
        }
      }
      // Arriving on a scene that has already played (a section scrolled back to), or on a slide already
      // built past a one-off tone change (going back): take that tone at once, the flood already happened.
      const done = scheduled
        .filter((job) => job.every === 0 && (next.settled ? job.step <= currentStep : job.step > 0 && job.step <= currentStep))
        .sort((a, b) => a.step - b.step || a.at - b.at);
      for (const job of done) {
        job.fired = 1;
        if (job.kind === 'tone') toneTarget = job.tone === 'red' ? 1 : 0;
      }
      const hadWord = wordOn;
      wordOn = anchors('word').length > 0;
      if (wordOn !== hadWord) wordAt = now;
      measureAll(true);
      syncSources(now);
      report();
    };

    const setStep = (next: number, now: number) => {
      const was = currentStep;
      currentStep = next;
      for (let k = was + 1; k <= next; k++) stepAt[k] = now;
      for (const job of scheduled) {
        if (job.step > next) job.fired = 0;
      }
      // Stepping back below every red build returns the slide to its arrival tone.
      if (next < was) {
        const redSteps = scheduled.filter((j) => j.kind === 'tone' && j.tone === 'red' && j.step <= next);
        if (redSteps.length === 0 && mood.tone === 0) {
          if (front) front = null;
          toneTarget = 0;
          if (reduce.matches) tone = 0;
          report();
        }
      }
      syncSources(now);
    };

    /** Fires every scheduled front and ripple that has come due. */
    const runSchedule = (now: number) => {
      for (const job of scheduled) {
        const since = stepAt[job.step];
        if (since === undefined || job.step > currentStep) continue;
        // With reduced motion only one-off tone changes apply, at once; repeats and ripples are motion.
        if (reduce.matches) {
          if (job.kind === 'tone' && job.every === 0 && job.fired === 0) {
            job.fired = 1;
            const { x, y } = centre(job.el);
            startFront(x, y, job.tone === 'red' ? 1 : 0, now);
          }
          continue;
        }
        const due = now - since - job.at;
        if (due < 0) continue;
        const occurrences = job.every > 0 ? Math.floor(due / job.every) + 1 : 1;
        if (occurrences <= job.fired) continue;
        job.fired = occurrences;
        const { x, y } = centre(job.el);
        if (job.kind === 'tone') startFront(x, y, job.tone === 'red' ? 1 : 0, now);
        else ripple(x, y, job.tone === 'rot', now);
      }
    };

    const draw = (now: number, still: boolean) => {
      const dt = Math.min(100, Math.max(0, now - lastFrame));
      lastFrame = now;
      const ease = still ? 1 : Math.min(1, dt / 320);
      const t = (still ? STILL_TIME : now) * 0.0012;

      runSchedule(now);

      level += (mood.level - level) * ease;
      if (!front) {
        tone += (toneTarget - tone) * (still ? 1 : Math.min(1, dt / 300));
        if (Math.abs(toneTarget - tone) < 0.003) tone = toneTarget;
      }
      for (let i = 0; i < dim.length; i++) dim[i]! += (dimTarget[i]! - dim[i]!) * ease;
      for (let i = sources.length - 1; i >= 0; i--) {
        const s = sources[i]!;
        s.strength += (s.target - s.strength) * (still ? 1 : Math.min(1, dt / 450));
        if (s.target === 0 && s.strength < 0.02) sources.splice(i, 1);
      }

      // A front started from an event can be stamped a moment after this frame's time: never a negative radius.
      const frontRadius = front ? Math.max(0, (now - front.born) * front.speed) : 0;
      if (front) {
        const far = Math.max(
          Math.hypot(front.x, front.y),
          Math.hypot(width - front.x, front.y),
          Math.hypot(front.x, height - front.y),
          Math.hypot(width - front.x, height - front.y),
        );
        if (frontRadius > far + FRONT_BAND) {
          tone = front.to;
          if (front.to === 0) clearSources();
          front = null;
        }
      }

      for (let c = 0; c < cols; c++) colWave[c] = Math.sin(c * 0.07 + t);
      for (let r = 0; r < rows; r++) rowWave[r] = Math.cos(r * 0.07 + t * 0.7);
      for (let k = 0; k < cols + rows; k++) diagWave[k] = Math.sin(k * 0.04 - t * 1.1);

      // Ripples brighten (life) or burn (rot) a band of dots; each touches only its own box.
      boost.fill(0);
      rotBand.fill(0);
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]!;
        const radius = Math.max(0, (now - rp.born) * RIPPLE_SPEED);
        if (radius > rp.reach) {
          ripples.splice(i, 1);
          continue;
        }
        const fade = 1 - radius / rp.reach;
        const reach = radius + RIPPLE_BAND;
        const c0 = Math.max(0, Math.floor((rp.x - reach) / spacing));
        const c1 = Math.min(cols - 1, Math.ceil((rp.x + reach) / spacing));
        const r0 = Math.max(0, Math.floor((rp.y - reach) / spacing));
        const r1 = Math.min(rows - 1, Math.ceil((rp.y + reach) / spacing));
        for (let r = r0; r <= r1; r++) {
          const dy = r * spacing + spacing / 2 - rp.y;
          for (let c = c0; c <= c1; c++) {
            const dx = c * spacing + spacing / 2 - rp.x;
            if (Math.abs(Math.sqrt(dx * dx + dy * dy) - radius) < RIPPLE_BAND) {
              const i2 = r * cols + c;
              if (rp.rot) {
                if (seed[i2]! < 0.75 * fade + 0.1) rotBand[i2] = 1;
              } else boost[i2] = Math.max(boost[i2]!, 0.45 * fade + 0.1);
            }
          }
        }
      }

      const live = sources.filter((s) => s.strength > 0.01 && now >= s.born);
      const diagonal = Math.hypot(width, height);
      const radii = live.map((s) => {
        const p = still ? 1 : Math.min(1, (now - s.born) / INFECT_GROW);
        // Grows fast, then keeps creeping outward slowly: the infection never quite stops.
        const creep = still ? 0 : Math.max(0, now - s.born - INFECT_GROW) * 0.006;
        return (1 - (1 - p) ** 3) * s.size * diagonal + creep;
      });
      const flicker = still ? 0 : now * 0.004;
      const wordAge = now - wordAt;

      counts.fill(0);
      for (let r = 0; r < rows; r++) {
        const y = r * spacing + spacing / 2;
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = c * spacing + spacing / 2;
          if (word[i]) {
            const shown = still ? wordOn : wordOn ? wordAge > wordDelay[i]! : wordAge < wordDelay[i]! * 0.5;
            if (shown) {
              const bucket = 14 + (colWave[c]! * rowWave[r]! > 0.25 ? 1 : 0);
              buckets[bucket]![counts[bucket]!++] = i;
              continue;
            }
          }
          // Inside a front the dot already has the colour the field is turning to.
          let inside = false;
          if (front) {
            const fx = x - front.x;
            const fy = y - front.y;
            const d = Math.sqrt(fx * fx + fy * fy);
            inside = d < frontRadius;
            if (Math.abs(d - frontRadius) < FRONT_BAND) boost[i] = Math.max(boost[i]!, 0.5);
          }
          const pal = inside ? 1 : 0;
          const healed = inside && front!.to === 0;
          let hot = rotBand[i] === 1;
          if (!hot && !healed && live.length > 0) {
            let inf = 0;
            for (let k = 0; k < live.length; k++) {
              const s = live[k]!;
              const radius = radii[k]!;
              if (radius <= 0) continue;
              const dx = x - s.x;
              const dy = y - s.y;
              const d2 = dx * dx + dy * dy;
              if (d2 >= radius * radius) continue;
              // At most about a third of the dots burn, densest where the source hangs.
              inf = Math.max(inf, s.strength * 0.36 * Math.min(1, (1 - Math.sqrt(d2) / radius) * 1.6));
            }
            // Fewer specks behind text (the focus dim), and each one flickers.
            const threshold = seed[i]! * (0.8 + 0.2 * Math.sin(flicker + seed[i]! * 40)) + 0.02;
            hot = inf * dim[i]! * dim[i]! > threshold;
          }
          if (hot) {
            const bucket = pal * 5 + 4;
            buckets[bucket]![counts[bucket]!++] = i;
            continue;
          }
          const value = ((colWave[c]! * rowWave[r]! + diagWave[c + r]! + 2) / 4) * dim[i]! * level + boost[i]!;
          const tier = Math.max(0, Math.min(3, Math.floor(value * 4)));
          const bucket = pal * 5 + tier;
          buckets[bucket]![counts[bucket]!++] = i;
        }
      }

      const outside = palette(tone);
      const insidePalette = front ? palette(front.to) : outside;
      ctx.fillStyle = outside.ground;
      ctx.fillRect(0, 0, width, height);
      if (front) {
        ctx.fillStyle = insidePalette.ground;
        ctx.beginPath();
        ctx.arc(front.x, front.y, frontRadius, 0, Math.PI * 2);
        ctx.fill();
      }
      const paint = (bucket: number, colour: string, size: number) => {
        const n = counts[bucket]!;
        if (n === 0) return;
        ctx.fillStyle = colour;
        const list = buckets[bucket]!;
        const half = size / 2;
        for (let k = 0; k < n; k++) {
          const i = list[k]!;
          const c = i % cols;
          const r = (i - c) / cols;
          ctx.fillRect(c * spacing + spacing / 2 - half, r * spacing + spacing / 2 - half, size, size);
        }
      };
      for (const [pal, colours] of [
        [0, outside],
        [1, insidePalette],
      ] as const) {
        for (let tier = 0; tier < 4; tier++) paint(pal * 5 + tier, colours.tiers[tier]!, dot);
        paint(pal * 5 + 4, colours.hot, dot * 1.35);
      }
      paint(14, WORD[0]!, Math.min(spacing - 3, dot * 2.5));
      paint(15, WORD[1]!, Math.min(spacing - 3, dot * 2.5));
    };

    // While the page scrolls, the field draws at most every other frame: scrolling stays smooth.
    let scrollingUntil = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const gap = now < scrollingUntil ? Math.max(frameGap, 1000 / 30) : frameGap;
      if (now - last < gap - 1) return;
      last = now;
      draw(now, false);
    };

    /** A still frame now (reduced motion, or a hidden tab coming back). */
    function paintNow() {
      if (reduce.matches) draw(performance.now(), true);
    }

    const running = () => raf !== 0;
    const sync = () => {
      const should = !document.hidden && !reduce.matches;
      if (should && !running()) {
        lastFrame = performance.now();
        raf = requestAnimationFrame(loop);
      }
      if (!should && running()) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      paintNow();
    };

    const onEvent = (event: Event) => {
      const detail = (event as CustomEvent<FieldEventDetail>).detail;
      if (!detail) return;
      const now = performance.now();
      if (detail.kind === 'tone') {
        if (reduce.matches) return; // a passing flash is motion; the slide's own tone stands
        startFront(detail.x, detail.y, detail.tone === 'red' ? 1 : 0, now, detail.speed);
      } else ripple(detail.x, detail.y, detail.tone === 'rot', now);
    };

    let seen: string | number | null = null;
    let seenScope = '';
    let pending = 0;
    api.current = {
      update: (next) => {
        if (next.visit !== seen || next.scope !== seenScope) {
          seen = next.visit;
          seenScope = next.scope;
          // A new arrival: wait for the scene's layout (and its swap from hidden) before measuring anchors.
          cancelAnimationFrame(pending);
          pending = requestAnimationFrame(() => {
            currentStep = next.step ?? 0;
            enter(next, performance.now());
            paintNow();
          });
          return;
        }
        setStep(next.step ?? 0, performance.now());
        paintNow();
      },
    };

    // The page scrolls over a fixed field: move text dimming and specks with their elements.
    let scrollPending = 0;
    const onScroll = () => {
      if (!options.current.follow) return;
      scrollingUntil = performance.now() + 160;
      if (scrollPending) return;
      scrollPending = requestAnimationFrame(() => {
        scrollPending = 0;
        measureAll(true);
        dim.set(dimTarget);
        paintNow();
      });
    };

    // Ripples under the mouse: one per 90 ms and 24 px of travel at most.
    let lastPointer = { at: 0, x: -1e3, y: -1e3 };
    const onPointer = (event: PointerEvent) => {
      if (!options.current.pointer || !running()) return;
      if (event.type === 'pointermove' && event.pointerType !== 'mouse') return;
      const now = performance.now();
      const moved = Math.hypot(event.clientX - lastPointer.x, event.clientY - lastPointer.y);
      if (event.type === 'pointermove' && (now - lastPointer.at < 90 || moved < 24)) return;
      lastPointer = { at: now, x: event.clientX, y: event.clientY };
      ripple(event.clientX, event.clientY, false, now, 160);
    };

    resize();
    canvas.dataset.ready = 'true';
    void document.fonts?.ready.then(() => {
      measureAll();
      paintNow();
    });
    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', sync);
    window.addEventListener(FIELD_EVENT, onEvent);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    sync();

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pending);
      cancelAnimationFrame(scrollPending);
      raf = 0;
      api.current = null;
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', sync);
      reduce.removeEventListener('change', sync);
      window.removeEventListener(FIELD_EVENT, onEvent);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, []);

  useEffect(() => {
    api.current?.update(scene);
  }, [scene]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
