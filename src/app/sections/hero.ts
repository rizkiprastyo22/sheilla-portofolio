import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../data/language.service';

import { CONTACT } from '../data/portfolio-content.model';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="hero" class="mx-auto max-w-6xl px-5 pb-16 pt-14">
      <div class="grid items-start gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <span class="inline-flex items-center gap-2 rounded-full bg-lav-2 px-3 py-1 text-sm font-bold text-purple-dark">
            <i class="h-2 w-2 rounded-full bg-purple" aria-hidden="true"></i>{{ c().hero.status }}
          </span>
          <h1 class="mt-5 font-display text-5xl font-extrabold leading-tight text-plum">
            {{ c().hero.hi }}<br>
            <span class="underline decoration-lav-3 decoration-8 underline-offset-4">Sheilla Anjani</span>
          </h1>
          <p class="mt-4 font-display text-2xl font-bold text-purple">Beyond the Test Case</p>
          <p class="text-lg text-muted">Looking beyond bugs, focusing on better solutions.</p>
          <p class="mt-5 max-w-xl text-lg">{{ c().hero.desc }}</p>
          <div class="mt-7 flex flex-wrap gap-3">
            <a href="#cases" class="rounded-full bg-purple px-6 py-3 font-bold text-white no-underline hover:bg-purple-dark">{{ c().hero.ctaCases }}</a>
            <button type="button" class="rounded-full border-2 border-purple px-6 py-3 font-bold text-purple" (click)="downloadCv()">{{ c().hero.ctaCv }}</button>
          </div>
          <p class="mt-6 flex flex-wrap gap-x-4 text-sm font-semibold text-muted">
            <span>{{ c().hero.location }}</span>
            <a class="text-purple" [href]="'mailto:' + email">{{ email }}</a>
            <a class="text-purple" [href]="waLink()" target="_blank" rel="noopener">WhatsApp</a>
          </p>
        </div>
        <aside class="rounded-3xl border border-line bg-card p-6 shadow-sm">
          <!-- TODO(Sheilla): foto formal-casual final menunggu client (D12); tanpa foto stok. -->
          <div class="grid aspect-[4/3] place-items-center rounded-2xl bg-lav text-center">
            <div><p class="font-display text-xl font-bold text-plum">{{ c().photo.title }}</p>
            <p class="mx-auto mt-1 max-w-xs text-sm text-muted">{{ c().photo.sub }}</p></div>
          </div>
          <dl class="mt-5 space-y-3">
            @for (fact of c().facts; track fact.label) {
              <div class="flex justify-between gap-4 border-b border-line pb-2 last:border-0">
                <dt class="text-sm font-semibold text-muted">{{ fact.label }}</dt>
                <dd class="text-right font-bold text-plum">{{ fact.value }}</dd>
              </div>
            }
          </dl>
        </aside>
      </div>
    </section>`
})
export class Hero {
  protected readonly i18n = inject(LanguageService);
  protected readonly c = this.i18n.content;
  protected readonly email = CONTACT.email;

  protected waLink(): string {
    return 'https://wa.me/' + CONTACT.whatsappNumber + '?text=' +
      encodeURIComponent(this.c().waPrefill);
  }

  // CV ATS teks polos dari data yang sama (placeholder, menunggu konfirmasi client).
  protected downloadCv(): void {
    const c = this.c();
    const lines = [
      'SHEILLA ANJANI',
      'Senior Quality Assurance · ' + c.hero.location + ' · ' + CONTACT.email, '',
      c.cv.summary.toUpperCase(), c.hero.desc, '',
      c.cv.skills.toUpperCase(),
      ...c.skills.groups.map(g => g.title + ': ' + g.items.join(', ')), '',
      c.cv.experience.toUpperCase(),
      ...[...c.journey.items].slice(3).reverse().flatMap(j =>
        [j.title + ' — ' + j.org + ' (' + j.when + ')', '  ' + j.text]), '',
      c.cv.education.toUpperCase(),
      ...[c.journey.items[2], c.journey.items[0]].flatMap(j =>
        [j.title + (j.badge && j.badge !== 'now' ? ' · ' + j.badge : '') + ' — ' + j.org + ' (' + j.when + ')', '  ' + j.text])
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'CV-ATS-Sheilla-Anjani-' + this.i18n.lang().toUpperCase() + '.txt';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
}
