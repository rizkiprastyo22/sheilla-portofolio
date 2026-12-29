import { describe, expect, it } from 'vitest';

// Minimal Node typings for this spec only, the project has no @types/node.
declare const process: { cwd(): string };
declare function require(name: string): unknown;
const { readFileSync } = require('node:fs') as { readFileSync(path: string, encoding: string): string };
const { join } = require('node:path') as { join(...parts: string[]): string };

const root = process.cwd();
const template = readFileSync(join(root, 'src/app/app.ts'), 'utf8');
const css = readFileSync(join(root, 'src/styles.css'), 'utf8');

function templateClasses(): Set<string> {
  const classes = new Set<string>();
  for (const match of template.matchAll(/class="([^"]+)"/g)) {
    for (const name of match[1].split(/\s+/)) if (name) classes.add(name);
  }
  for (const match of template.matchAll(/\[class\.([\w-]+)\]/g)) classes.add(match[1]);
  for (const match of template.matchAll(/classList\.(?:add|toggle)\('([\w-]+)'/g)) classes.add(match[1]);
  return classes;
}

function selectorClasses(source: string): Set<string> {
  const withoutComments = source.replace(/\/\*[\s\S]*?\*\//g, '');
  const classes = new Set<string>();
  for (const match of withoutComments.matchAll(/([^{}]+)\{/g)) {
    for (const name of match[1].matchAll(/\.([A-Za-z_][\w-]*)/g)) classes.add(name[1]);
  }
  return classes;
}

describe('CSS visual parity coverage', () => {
  it('every class used by the public template has a CSS rule', () => {
    const covered = selectorClasses(css);
    const missing = [...templateClasses()].filter((name) => !covered.has(name));
    expect(missing).toEqual([]);
  });

  it('CSS has balanced braces and no orphan declaration blocks', () => {
    const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
    expect(withoutComments.split('{').length).toBe(withoutComments.split('}').length);
    // A declaration line directly following a closed rule, with no selector,
    // silently makes browsers drop the following rules. Catch that shape.
    expect(withoutComments).not.toMatch(/\}\s*\n\s*[a-z-]+\s*:[^;{}]+;/);
    expect(withoutComments).not.toMatch(/^\s*[a-z-]+\s*:[^;{}]+;\s*\}/m);
  });

  it('key public component rules survive internal cleanup', () => {
    for (const selector of [
      '.brand{', '.subnav a{', '.btn{', '.photo-card{', '.photo-ph{',
      '.fact-rows{', '.fact{', '.fact dt{', '.fact dd{', '.hero-contact{',
      '.filter-btn{', '.filter-btn.active{', '.case-body{', '.case-label{',
      '.tag-row{', '.tag{', '.contact-box{', '.modal-box{',
      '.steps,.skill-grid,.beyond-grid{grid-template-columns:1fr 1fr}',
      '.steps,.skill-grid,.beyond-grid,.case-grid,.exp-grid{grid-template-columns:1fr}',
      '.contact-box{padding:28px 22px}',
    ]) {
      expect(css, selector).toContain(selector);
    }
  });

  it('internal presentation selectors stay out of public CSS', () => {
    for (const selector of ['.mode-switch', '.draft-note', 'body.presenting', '#view-present', '.pres-hero', '.moscow', '.swatches']) {
      expect(css, selector).not.toContain(selector);
    }
  });
});
