export interface SectionPosition {
  id: string;
  /** Distance from the section top to the viewport top, as in getBoundingClientRect().top. */
  top: number;
}

/**
 * Single source of truth for the active nav section.
 * The active section is the last one whose top has passed the probe line.
 * Clicking a nav tab never sets the active state directly; it only scrolls,
 * and this function derives the one active section from the scroll position.
 */
export function pickActiveSection(sections: readonly SectionPosition[], probeY: number): string {
  let active = '';
  for (const section of sections) {
    if (section.top <= probeY) active = section.id;
  }
  return active;
}
