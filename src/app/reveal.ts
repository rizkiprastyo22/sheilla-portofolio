/**
 * Fade-in reveals: hero on load, each section once when it scrolls into view.
 *
 * Content is visible by default in CSS. JavaScript only arms the hidden
 * start state (`.reveal-armed`) when it can also reveal it, so content is
 * never stranded invisible when JS or IntersectionObserver is unavailable
 * or when the user prefers reduced motion.
 */
export interface RevealController {
  /** Fade the hero in. Idempotent, safe to call before or after setup. */
  revealHero(): void;
  disconnect(): void;
}

export interface RevealOptions {
  reducedMotion: boolean;
  /** Injectable for tests; defaults to the window IntersectionObserver. */
  observerFactory?: (
    callback: IntersectionObserverCallback,
    options: IntersectionObserverInit,
  ) => IntersectionObserver;
}

export function setupReveals(root: ParentNode, options: RevealOptions): RevealController {
  const els = [...root.querySelectorAll<HTMLElement>('.reveal')];
  const hero = els.find((el) => el.id === 'hero') ?? null;
  const factory =
    options.observerFactory ??
    (typeof IntersectionObserver !== 'undefined'
      ? (cb: IntersectionObserverCallback, init: IntersectionObserverInit) =>
          new IntersectionObserver(cb, init)
      : undefined);

  if (options.reducedMotion || !factory) {
    els.forEach((el) => el.classList.add('visible'));
    return { revealHero: () => hero?.classList.add('visible'), disconnect: () => undefined };
  }

  els.forEach((el) => el.classList.add('reveal-armed'));

  const io = factory(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      }
    },
    // Reveal once roughly the top half of the section has entered, per client request.
    { rootMargin: '0px 0px -45% 0px', threshold: 0 },
  );
  els.filter((el) => el !== hero).forEach((el) => io.observe(el));

  let heroRevealed = false;
  return {
    revealHero() {
      if (!hero || heroRevealed) return;
      heroRevealed = true;
      // Two frames so the armed start state is painted before the
      // transition to visible begins, even when reveal follows arming
      // in the same tick (loader skipped instantly).
      requestAnimationFrame(() =>
        requestAnimationFrame(() => hero.classList.add('visible')),
      );
    },
    disconnect: () => io.disconnect(),
  };
}
