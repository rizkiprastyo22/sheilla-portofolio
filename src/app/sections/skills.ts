import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../data/language.service';

@Component({
  selector: 'app-skills', changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="skills" class="mx-auto max-w-6xl scroll-mt-24 px-5 py-14">
      <p class="text-sm font-extrabold uppercase tracking-widest text-purple">{{ c().skills.kicker }}</p>
      <h2 class="mt-2 font-display text-4xl font-extrabold text-plum">{{ c().skills.title }}</h2>
      <p class="mt-3 max-w-2xl text-lg text-muted">{{ c().skills.lead }}</p>
      <div class="mt-8 grid gap-4 md:grid-cols-3">
        @for (group of c().skills.groups; track group.title) {
          <article class="rounded-3xl border border-line bg-card p-6">
            <h3 class="font-display text-xl font-bold text-plum">{{ group.title }}</h3>
            <div class="mt-4 flex flex-wrap gap-2">
              @for (skill of group.items; track skill) {
                <span class="rounded-full bg-lav-2 px-3 py-1 text-sm font-bold text-purple-dark">{{ skill }}</span>
              }
            </div>
          </article>
        }
      </div>
      <p class="mt-6 rounded-2xl border border-line bg-lav p-4 text-sm">
        <strong aria-hidden="true">⚠</strong> {{ c().skills.note }}
      </p>
    </section>`
})
export class Skills {
  protected readonly i18n = inject(LanguageService);
  protected readonly c = this.i18n.content;
}
