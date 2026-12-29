import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../data/language.service';

import { CONTACT } from '../data/portfolio-content.model';
import type { Lang } from '../data/portfolio-content.model';

@Component({
  selector: 'app-site-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-5 py-3">
        <a href="#top" class="flex items-center gap-3 no-underline">
          <span class="grid h-10 w-10 place-items-center rounded-xl bg-purple font-display font-bold text-white" aria-hidden="true">SA</span>
          <span class="font-display font-bold text-plum">Sheilla Anjani
            <small class="block text-xs font-semibold text-muted">{{ i18n.content().brandSub }}</small>
          </span>
        </a>
        <nav class="order-3 flex w-full flex-wrap gap-x-4 gap-y-1 text-sm font-semibold lg:order-2 lg:w-auto lg:flex-1 lg:justify-center" aria-label="Sections">
          @for (item of i18n.content().nav; track item.id) {
            <a class="text-body no-underline hover:text-purple" [href]="'#' + item.id">{{ item.label }}</a>
          }
        </nav>
        <div class="order-2 ml-auto flex items-center gap-2 lg:order-3 lg:ml-0">
          <div class="flex overflow-hidden rounded-full border border-line" role="group" aria-label="Language">
            @for (l of langs; track l) {
              <button type="button" class="min-h-10 px-3 text-sm font-bold"
                [class.bg-purple]="i18n.lang() === l" [class.text-white]="i18n.lang() === l"
                [attr.aria-pressed]="i18n.lang() === l" (click)="i18n.setLang(l)">{{ l.toUpperCase() }}</button>
            }
          </div>
          <a class="rounded-full bg-purple px-4 py-2 text-sm font-bold text-white no-underline hover:bg-purple-dark"
             [href]="waLink()" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </header>`
})
export class SiteHeader {
  protected readonly i18n = inject(LanguageService);
  protected readonly langs: Lang[] = ['en', 'id'];
  protected waLink(): string {
    return 'https://wa.me/' + CONTACT.whatsappNumber + '?text=' +
      encodeURIComponent(this.i18n.content().waPrefill);
  }
}
