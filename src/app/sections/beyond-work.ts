import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../data/language.service';

@Component({
  selector: 'app-beyond-work', changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="beyond" class="mx-auto max-w-6xl scroll-mt-24 px-5 py-14">
      <p class="text-sm font-extrabold uppercase tracking-widest text-purple">{{ c().beyond.kicker }}</p>
      <h2 class="mt-2 font-display text-4xl font-extrabold text-plum">{{ c().beyond.title }}</h2>
      <p class="mt-3 max-w-2xl text-lg text-muted">{{ c().beyond.lead }}</p>
      <div class="mt-8 grid gap-4 md:grid-cols-3">
        @for (item of c().beyond.items; track item.title) {
          <article class="rounded-3xl border border-line bg-card p-6">
            <p class="text-sm font-extrabold uppercase tracking-wide text-purple">{{ item.when }}</p>
            <h3 class="mt-1 font-display text-xl font-bold text-plum">{{ item.title }}</h3>
            <p class="mt-2">{{ item.text }}</p>
          </article>
        }
      </div>
    </section>`
})
export class BeyondWork {
  protected readonly i18n = inject(LanguageService);
  protected readonly c = this.i18n.content;
}
