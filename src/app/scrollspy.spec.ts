import { describe, expect, it } from 'vitest';
import { pickActiveSection } from './scrollspy';

declare const process: { cwd(): string };
declare function require(name: string): unknown;
const { readFileSync } = require('node:fs') as { readFileSync(path: string, encoding: string): string };
const { join } = require('node:path') as { join(...parts: string[]): string };

const root = process.cwd();
const appSource = readFileSync(join(root, 'src/app/app.ts'), 'utf8');
const css = readFileSync(join(root, 'src/styles.css'), 'utf8');

const NAV_IDS = ['whosme', 'how', 'cases', 'expertise', 'journey', 'skills', 'beyond', 'contact'];
const PROBE = 300;

function sectionsAt(scrollY: number) {
  // Sections stacked 800px apart starting at document offset 900.
  return NAV_IDS.map((id, i) => ({ id, top: 900 + i * 800 - scrollY }));
}

function activeTabs(active: string): string[] {
  return NAV_IDS.filter((id) => id === active);
}

describe('scrollspy single active tab (regression: click then scroll showed two active)', () => {
  it('clicking a tab then scrolling away leaves exactly one active tab at every step', () => {
    // User clicks "journey": the click only scrolls, active is derived from position.
    // Then the user scrolls up and down through other sections.
    const journeyScrollY = 900 + NAV_IDS.indexOf('journey') * 800 - 140;
    const scrollJourney = [0, 1200, journeyScrollY, journeyScrollY - 900, journeyScrollY + 1500, 400, 5200, 0];
    for (const scrollY of scrollJourney) {
      const active = pickActiveSection(sectionsAt(scrollY), PROBE);
      expect(activeTabs(active).length, `scrollY=${scrollY}`).toBeLessThanOrEqual(1);
    }
    expect(pickActiveSection(sectionsAt(journeyScrollY), PROBE)).toBe('journey');
    // After scrolling away from the clicked tab, only the new section is active.
    expect(pickActiveSection(sectionsAt(journeyScrollY - 900), PROBE)).not.toBe('journey');
  });

  it('nav click never sets active state directly, scroll position is the only source', () => {
    expect(appSource).not.toMatch(/\(click\)="[^"]*activeSection/);
    expect(appSource).toContain('pickActiveSection');
    // Exactly one template binding decides the active class, from the one signal.
    expect(appSource.match(/\[class\.active\]="activeSection\(\)===n\[0\]"/g)).toHaveLength(1);
  });

  it('hover style cannot stick after a tap and mimic a second active tab', () => {
    // Hover paint for nav tabs must be limited to devices with a real hover pointer.
    expect(css).toMatch(/@media \(hover:hover\) and \(pointer:fine\)\{[^}]*\.subnav a:hover/);
    expect(css).not.toMatch(/^\.subnav a:hover/m);
    // Active paint differs from hover paint so the two states never look identical.
    const hover = css.match(/\.subnav a:hover\{([^}]*)\}/)?.[1] ?? '';
    const active = css.match(/\.subnav a\.active\{([^}]*)\}/)?.[1] ?? '';
    expect(active).not.toBe('');
    expect(active).not.toBe(hover);
  });
});
