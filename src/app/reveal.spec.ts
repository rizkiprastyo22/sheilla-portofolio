// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { setupReveals } from './reveal';

declare const process: { cwd(): string };
declare function require(name: string): unknown;
const { readFileSync } = require('node:fs') as { readFileSync(path: string, encoding: string): string };
const { join } = require('node:path') as { join(...parts: string[]): string };
const appSource = readFileSync(join(process.cwd(), 'src/app/app.ts'), 'utf8');
const css = readFileSync(join(process.cwd(), 'src/styles.css'), 'utf8');

class FakeObserver {
  static last: FakeObserver | null = null;
  observed = new Set<Element>();
  unobserved: Element[] = [];
  constructor(private cb: IntersectionObserverCallback) {
    FakeObserver.last = this;
  }
  observe(el: Element) {
    this.observed.add(el);
  }
  unobserve(el: Element) {
    this.observed.delete(el);
    this.unobserved.push(el);
  }
  disconnect() {
    this.observed.clear();
  }
  intersect(el: Element) {
    this.cb(
      [{ target: el, isIntersecting: true } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    );
  }
}

function buildDom() {
  document.body.innerHTML = `
    <section class="hero reveal" id="hero"></section>
    <section class="block reveal" id="whosme"></section>
    <section class="block reveal" id="cases"></section>`;
  return {
    hero: document.getElementById('hero')!,
    whosme: document.getElementById('whosme')!,
    cases: document.getElementById('cases')!,
  };
}

const factory = (cb: IntersectionObserverCallback) =>
  new FakeObserver(cb) as unknown as IntersectionObserver;

const nextFrames = () =>
  new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
  );

describe('fade-in reveals (regression: hero shipped pre-visible, no initial fade)', () => {
  it('hero is not hard-coded visible in the template', () => {
    expect(appSource).toContain('class="hero reveal" id="hero"');
    expect(appSource).not.toContain('hero reveal visible');
  });

  it('hero starts armed hidden and fades in on load via revealHero', async () => {
    const { hero } = buildDom();
    const ctl = setupReveals(document, { reducedMotion: false, observerFactory: factory });
    expect(hero.classList.contains('reveal-armed')).toBe(true);
    expect(hero.classList.contains('visible')).toBe(false);
    ctl.revealHero();
    await nextFrames();
    expect(hero.classList.contains('visible')).toBe(true);
    ctl.revealHero(); // idempotent
    expect(hero.classList.contains('visible')).toBe(true);
  });

  it('sections stay hidden until they intersect, then reveal once', () => {
    const { whosme, cases } = buildDom();
    setupReveals(document, { reducedMotion: false, observerFactory: factory });
    const io = FakeObserver.last!;
    expect(io.observed.has(whosme)).toBe(true);
    expect(whosme.classList.contains('visible')).toBe(false);
    io.intersect(whosme);
    expect(whosme.classList.contains('visible')).toBe(true);
    expect(io.unobserved).toContain(whosme); // once only, no re-hide on scroll back
    expect(cases.classList.contains('visible')).toBe(false);
  });

  it('reduced motion shows everything immediately, nothing armed', () => {
    const { hero, whosme } = buildDom();
    setupReveals(document, { reducedMotion: true, observerFactory: factory });
    for (const el of [hero, whosme]) {
      expect(el.classList.contains('visible')).toBe(true);
      expect(el.classList.contains('reveal-armed')).toBe(false);
    }
  });

  it('without IntersectionObserver content is shown, never stranded hidden', () => {
    const { hero, cases } = buildDom();
    const saved = globalThis.IntersectionObserver;
    // @ts-expect-error simulating a browser without IntersectionObserver
    delete globalThis.IntersectionObserver;
    try {
      setupReveals(document, { reducedMotion: false });
    } finally {
      globalThis.IntersectionObserver = saved;
    }
    expect(hero.classList.contains('visible')).toBe(true);
    expect(cases.classList.contains('visible')).toBe(true);
  });

  it('CSS keeps content visible by default and only hides the armed state', () => {
    expect(css).not.toMatch(/^\.reveal\{[^}]*opacity:0/m);
    expect(css).toContain('.reveal.reveal-armed{opacity:0');
    expect(css).toContain('.reveal.reveal-armed.visible{opacity:1');
    expect(css).toMatch(/prefers-reduced-motion:reduce\)\{[\s\S]*?\.reveal,\.reveal\.reveal-armed[^{]*\{opacity:1/);
  });
});
