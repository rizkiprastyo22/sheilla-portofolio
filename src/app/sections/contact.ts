import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../data/language.service';

import { CONTACT } from '../data/portfolio-content.model';

@Component({
  selector: 'app-contact', changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="mx-auto max-w-6xl scroll-mt-24 px-5 py-14">
      <div class="rounded-[2rem] bg-plum p-8 text-white md:p-12">
        <h2 class="font-display text-4xl font-extrabold">{{ c().contact.title }}</h2>
        <p class="mt-3 max-w-2xl text-lg text-lav-3">{{ c().contact.lead }}</p>
        <div class="mt-7 flex flex-wrap gap-3">
          <a class="rounded-full bg-white px-6 py-3 font-bold text-plum no-underline"
             [href]="'mailto:' + email">{{ c().contact.email }}</a>
          <a class="rounded-full border-2 border-white px-6 py-3 font-bold text-white no-underline"
             [href]="waLink()" target="_blank" rel="noopener">WhatsApp</a>
          <!-- TODO(Sheilla): LinkedIn resmi belum dikirim client (D12). -->
          @if (linkedinUrl) {
            <a class="rounded-full border-2 border-white px-6 py-3 font-bold text-white no-underline"
               [href]="linkedinUrl" target="_blank" rel="noopener">LinkedIn</a>
          } @else {
            <span class="rounded-full border-2 border-dashed border-lav-3 px-6 py-3 font-bold text-lav-3"
              aria-disabled="true">{{ c().contact.linkedin }}</span>
          }
        </div>
        <p class="mt-6 text-sm text-lav-3">{{ c().contact.meta }}</p>
      </div>
    </section>`
})
export class Contact {
  protected readonly i18n = inject(LanguageService);
  protected readonly c = this.i18n.content;
  protected readonly email = CONTACT.email;
  protected readonly linkedinUrl = CONTACT.linkedinUrl;
  protected waLink(): string {
    return 'https://wa.me/' + CONTACT.whatsappNumber + '?text=' +
      encodeURIComponent(this.c().waPrefill);
  }
}
