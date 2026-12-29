import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../data/language.service';

@Component({
  selector: 'app-whos-me', changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="whosme" class="mx-auto max-w-6xl scroll-mt-24 px-5 py-14">
      <p class="text-sm font-extrabold uppercase tracking-widest text-purple">{{ c().who.kicker }}</p>
      <h2 class="mt-2 font-display text-4xl font-extrabold text-plum">{{ c().who.title }}</h2>
      <!-- main berisi <strong> dari data prototipe; sanitasi Angular tetap berlaku. -->
      <p class="mt-5 max-w-3xl text-lg" [innerHTML]="c().who.main"></p>
      <div class="mt-6 flex flex-wrap gap-2">
        @for (chip of c().who.chips; track chip) {
          <span class="rounded-full bg-lav-2 px-3 py-1 text-sm font-bold text-purple-dark">{{ chip }}</span>
        }
      </div>
      <div class="mt-8 grid gap-4 md:grid-cols-3">
        @for (v of c().who.values; track v.title) {
          <article class="rounded-3xl border border-line bg-card p-6">
            <h3 class="font-display text-xl font-bold text-plum">{{ v.title }}</h3>
            <p class="mt-2">{{ v.text }}</p>
          </article>
        }
      </div>
    </section>`
})
export class WhosMe {
  protected readonly i18n = inject(LanguageService);
  protected readonly c = this.i18n.content;
}
