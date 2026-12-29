import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../data/language.service';

@Component({
  selector: 'app-how-i-work', changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="how" class="mx-auto max-w-6xl scroll-mt-24 px-5 py-14">
      <p class="text-sm font-extrabold uppercase tracking-widest text-purple">{{ c().how.kicker }}</p>
      <h2 class="mt-2 font-display text-4xl font-extrabold text-plum">{{ c().how.title }}</h2>
      <p class="mt-3 max-w-2xl text-lg text-muted">{{ c().how.lead }}</p>
      <div class="mt-8 grid gap-4 md:grid-cols-3">
        @for (s of c().how.steps; track s.num) {
          <article class="rounded-3xl border border-line bg-card p-6">
            <span class="font-display text-3xl font-extrabold text-lav-3" aria-hidden="true">{{ s.num }}</span>
            <h3 class="mt-2 font-display text-xl font-bold text-plum">{{ s.title }}</h3>
            <p class="mt-2">{{ s.text }}</p>
            <p class="mt-3 rounded-2xl bg-lav p-3 text-sm">{{ s.plain }}</p>
          </article>
        }
      </div>
    </section>`
})
export class HowIWork {
  protected readonly i18n = inject(LanguageService);
  protected readonly c = this.i18n.content;
}
