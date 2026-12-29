import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../data/language.service';
import type { CaseCategory } from '../data/portfolio-content.model';

type Filter = 'all' | CaseCategory;

@Component({
  selector: 'app-case-studies', changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="cases" class="mx-auto max-w-6xl scroll-mt-24 px-5 py-14">
      <p class="text-sm font-extrabold uppercase tracking-widest text-purple">{{ c().cases.kicker }}</p>
      <h2 class="mt-2 font-display text-4xl font-extrabold text-plum">{{ c().cases.title }}</h2>
      <p class="mt-3 max-w-2xl text-lg text-muted">{{ c().cases.lead }}</p>
      <div class="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter case studies">
        @for (f of filters; track f) {
          <button type="button" class="min-h-10 rounded-full border border-line px-4 font-bold"
            [class.bg-purple]="filter() === f" [class.text-white]="filter() === f"
            [attr.aria-pressed]="filter() === f" (click)="filter.set(f)">{{ c().cases.filters[f] }}</button>
        }
      </div>
      <div class="mt-6 grid gap-4 md:grid-cols-2">
        @for (item of visible(); track item.id) {
          <article class="flex flex-col rounded-3xl border border-line bg-card p-6">
            <span class="text-xs font-extrabold uppercase tracking-widest text-purple">{{ item.catLabel }}</span>
            <h3 class="mt-2 font-display text-2xl font-bold text-plum">{{ item.title }}</h3>
            <p class="mt-1 text-sm font-semibold text-muted">{{ item.org }}</p>
            <div class="mt-4 flex overflow-hidden rounded-full border border-line" role="group">
              <button type="button" class="min-h-10 flex-1 px-3 text-sm font-bold"
                [class.bg-purple]="mode(item.id) === 'scope'" [class.text-white]="mode(item.id) === 'scope'"
                [attr.aria-pressed]="mode(item.id) === 'scope'"
                (click)="setMode(item.id, 'scope')">{{ c().cases.tabScope }}</button>
              <button type="button" class="min-h-10 flex-1 px-3 text-sm font-bold"
                [class.bg-purple]="mode(item.id) === 'impact'" [class.text-white]="mode(item.id) === 'impact'"
                [attr.aria-pressed]="mode(item.id) === 'impact'"
                (click)="setMode(item.id, 'impact')">{{ c().cases.tabImpact }}</button>
            </div>
            <p class="mt-4 flex-1" [class.rounded-2xl]="mode(item.id) === 'impact'"
               [class.bg-lav]="mode(item.id) === 'impact'" [class.p-3]="mode(item.id) === 'impact'">
              {{ mode(item.id) === 'scope' ? item.scope : item.impact }}
            </p>
            <div class="mt-4 flex flex-wrap gap-2">
              @for (tool of item.tools.slice(0, 3); track tool) {
                <span class="rounded-full bg-lav-2 px-3 py-1 text-sm font-bold text-purple-dark">{{ tool }}</span>
              }
            </div>
          </article>
        }
      </div>
      <p class="mt-6 rounded-2xl border border-line bg-lav p-4 text-sm">
        <strong aria-hidden="true">⚠</strong> {{ c().cases.note }}
      </p>
    </section>`
})
export class CaseStudies {
  protected readonly i18n = inject(LanguageService);
  protected readonly c = this.i18n.content;
  protected readonly filters: Filter[] = ['all', 'manual', 'api', 'web'];
  protected readonly filter = signal<Filter>('all');
  private readonly modes = signal<Record<string, 'scope' | 'impact'>>({});
  protected readonly visible = computed(() =>
    this.c().cases.items.filter(i => this.filter() === 'all' || i.cat === this.filter()));

  protected mode(id: string): 'scope' | 'impact' { return this.modes()[id] ?? 'scope'; }
  protected setMode(id: string, mode: 'scope' | 'impact'): void {
    this.modes.update(m => ({ ...m, [id]: mode }));
  }
}
