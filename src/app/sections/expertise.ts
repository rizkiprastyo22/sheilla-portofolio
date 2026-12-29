import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../data/language.service';

@Component({
  selector: 'app-expertise', changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="expertise" class="mx-auto max-w-6xl scroll-mt-24 px-5 py-14">
      <p class="text-sm font-extrabold uppercase tracking-widest text-purple">{{ c().expertise.kicker }}</p>
      <h2 class="mt-2 font-display text-4xl font-extrabold text-plum">{{ c().expertise.title }}</h2>
      <p class="mt-3 max-w-2xl text-lg text-muted">{{ c().expertise.lead }}</p>
      <div class="mt-8 grid gap-4 md:grid-cols-2">
        @for (item of c().expertise.items; track item.title) {
          <article class="rounded-3xl border border-line bg-card p-6">
            <h3 class="font-display text-xl font-bold text-plum">{{ item.title }}</h3>
            <p class="mt-2">{{ item.text }}</p>
            <p class="mt-3 rounded-2xl bg-lav p-3 text-sm">{{ item.plain }}</p>
          </article>
        }
      </div>
    </section>`
})
export class Expertise {
  protected readonly i18n = inject(LanguageService);
  protected readonly c = this.i18n.content;
}
