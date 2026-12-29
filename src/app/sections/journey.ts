import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../data/language.service';

@Component({
  selector: 'app-journey', changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="journey" class="mx-auto max-w-6xl scroll-mt-24 px-5 py-14">
      <p class="text-sm font-extrabold uppercase tracking-widest text-purple">{{ c().journey.kicker }}</p>
      <h2 class="mt-2 font-display text-4xl font-extrabold text-plum">{{ c().journey.title }}</h2>
      <p class="mt-3 max-w-2xl text-lg text-muted">{{ c().journey.lead }}</p>
      <ol class="mt-8 space-y-4 border-l-2 border-lav-3 pl-6">
        @for (item of c().journey.items; track item.when + item.title) {
          <li class="relative rounded-3xl border border-line bg-card p-6">
            <span class="absolute -left-[31px] top-7 h-3 w-3 rounded-full"
              [class.bg-purple]="item.badge === 'now'" [class.bg-lav-3]="item.badge !== 'now'" aria-hidden="true"></span>
            <p class="text-sm font-extrabold uppercase tracking-wide text-purple">{{ item.when }}</p>
            <h3 class="mt-1 font-display text-xl font-bold text-plum">{{ item.title }}
              @if (item.badge && item.badge !== 'now') {
                <span class="ml-2 rounded-full bg-lav-2 px-2 py-0.5 align-middle text-xs font-bold text-purple-dark">{{ item.badge }}</span>
              }
            </h3>
            <p class="text-sm font-semibold text-muted">{{ item.org }}</p>
            <p class="mt-2">{{ item.text }}</p>
          </li>
        }
      </ol>
    </section>`
})
export class Journey {
  protected readonly i18n = inject(LanguageService);
  protected readonly c = this.i18n.content;
}
