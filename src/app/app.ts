import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from './data/language.service';
import { SiteHeader } from './sections/site-header';
import { Hero } from './sections/hero';
import { WhosMe } from './sections/whos-me';
import { HowIWork } from './sections/how-i-work';
import { CaseStudies } from './sections/case-studies';
import { Expertise } from './sections/expertise';
import { Journey } from './sections/journey';
import { Skills } from './sections/skills';
import { BeyondWork } from './sections/beyond-work';
import { Contact } from './sections/contact';

// Urutan 9 section sesuai D6: Hero, Who's Me, How I Work, Studi Kasus,
// Expertise, Journey, Skills, Beyond Work, Kontak.
@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SiteHeader, Hero, WhosMe, HowIWork, CaseStudies, Expertise,
            Journey, Skills, BeyondWork, Contact],
  template: `
    <app-site-header />
    <main id="top">
      <app-hero />
      <app-whos-me />
      <app-how-i-work />
      <app-case-studies />
      <app-expertise />
      <app-journey />
      <app-skills />
      <app-beyond-work />
      <app-contact />
    </main>
    <footer class="mx-auto max-w-6xl px-5 pb-10 text-center text-sm text-muted">
      {{ i18n.content().footer }}
    </footer>
    <a href="#top" aria-label="Back to top"
       class="fixed bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-purple font-bold text-white no-underline shadow-lg">↑</a>`
})
export class App {
  protected readonly i18n = inject(LanguageService);
}
