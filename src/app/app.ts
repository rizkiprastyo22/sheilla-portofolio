import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { CONTENT_EN } from './data/content.en';
import { CONTENT_ID } from './data/content.id';
import { WA_NUMBER } from './data/portfolio-content.model';
import { pickActiveSection } from './scrollspy';

type Lang = 'en' | 'id';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div id="loader" role="status" aria-label="Loading" [class.done]="loaderDone()" (click)="hideLoader()">
  <div class="loader-badge">SA</div>
  <div class="loader-name">Sheilla Anjani</div>
  <div class="loader-sub">Beyond the Test Case</div>
  <div class="loader-bar"><span></span></div>
  <button id="skip-loader" type="button" (click)="hideLoader()">Skip</button>
</div>

<header class="topbar">
  <div class="topbar-in">
    <a class="brand" href="#top" id="brand-link">
      <span class="mono">SA</span>
      <span>Sheilla Anjani<small>{{ t().brandSub }}</small></span>
    </a>
    <div class="lang-switch" aria-label="Language">
      <button type="button" data-lang="en" [class.active]="lang()==='en'" (click)="setLang('en')">EN</button>
      <button type="button" data-lang="id" [class.active]="lang()==='id'" (click)="setLang('id')">ID</button>
    </div>
    <div class="top-contact">
      <a class="icon-btn" href="mailto:sheilla.anjani@gmail.com" aria-label="Email Sheilla" title="Email">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 7L22 7"/></svg>
      </a>
      <a class="icon-btn" id="wa-top" [href]="waLink()" target="_blank" rel="noopener" aria-label="WhatsApp Sheilla" title="WhatsApp">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z"/></svg>
      </a>
      <span class="icon-btn disabled" aria-label="LinkedIn menunggu tautan resmi client" title="LinkedIn, menunggu tautan resmi">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.7 4.8 6.1V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>
      </span>
    </div>
  </div>
  <nav class="subnav" aria-label="Navigasi bagian">
    <div class="subnav-in" id="subnav">@for (n of navItems(); track n[0]) { <a [href]="'#' + n[0]" [class.active]="activeSection()===n[0]" [attr.aria-current]="activeSection()===n[0] ? 'true' : null" (click)="onNavClick($event)">{{ n[1] }}</a> }</div>
  </nav>
</header>

<main id="top">
  <div class="wrap">
    <section class="hero reveal visible" id="hero">
      <div class="hero-grid">
        <div>
          <span class="status-pill"><span>{{ t().hero.status }}</span></span>
          <h1><span>{{ t().hero.hi }}</span><br><span class="hl">Sheilla Anjani<svg viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 9c60-6 180-7 294-3" stroke="#c4b5fd" stroke-width="6" fill="none" stroke-linecap="round"/></svg></span></h1>
          <p class="theme-line">Beyond the Test Case</p>
          <p class="theme-sub">Looking beyond bugs, focusing on better solutions.</p>
          <p class="hero-desc">{{ t().hero.desc }}</p>
          <div class="hero-ctas">
            <a class="btn btn-primary" href="#cases"><span>{{ t().hero.ctaCases }}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
            <button class="btn btn-ghost" type="button" id="open-cv" (click)="openCv()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5M4 20h16"/></svg>
              <span>{{ t().hero.ctaCv }}</span></button>
          </div>
          <div class="hero-contact">
            <span>{{ t().hero.location }}</span>
            <a href="mailto:sheilla.anjani@gmail.com" style="font-weight:800">sheilla.anjani@gmail.com</a>
            <a [href]="waLink()" id="wa-hero" target="_blank" rel="noopener" style="font-weight:800">WhatsApp</a>
          </div>
        </div>
        <aside class="photo-card" aria-label="Profile summary">
          <div class="photo-ph">
            <div class="big-mono">SA</div>
            <b>{{ t().photo.title }}</b>
            <span>{{ t().photo.sub }}</span>
          </div>
          <dl class="fact-rows" id="fact-rows">@for (f of t().facts; track f[0]) { <div class="fact"><dt>{{ f[0] }}</dt><dd>{{ f[1] }}</dd></div> }</dl>
        </aside>
      </div>
    </section>

    <section class="block reveal" id="whosme">
      <span class="kicker">{{ t().who.kicker }}</span>
      <h2 class="title">{{ t().who.title }}</h2>
      <div class="who-grid">
        <div class="card">
          <p class="who-main" id="who-main" [innerHTML]="t().who.main"></p>
        </div>
        <div class="values" id="who-values">@for (v of t().who.values; track v[0]) { <div class="value"><h3>{{ v[0] }}</h3><p>{{ v[1] }}</p></div> }</div>
      </div>
    </section>

    <section class="block reveal" id="how">
      <span class="kicker">{{ t().how.kicker }}</span>
      <h2 class="title">{{ t().how.title }}</h2>
      <p class="lead">{{ t().how.lead }}</p>
      <div class="steps" id="how-steps" style="margin-top:44px">@for (s of t().how.steps; track s[0]) { <article class="card step"><span class="num">{{ s[0] }}</span><h3>{{ s[1] }}</h3><p>{{ s[2] }}</p></article> }</div>
    </section>

    <section class="block reveal" id="cases">
      <span class="kicker">{{ t().cases.kicker }}</span>
      <h2 class="title">{{ t().cases.title }}</h2>
      <p class="lead">{{ t().cases.lead }}</p>
      <div class="filter-bar" id="filter-bar" role="group" aria-label="Filter case studies">@for (k of filterKeys(); track k) { <button type="button" class="filter-btn" [class.active]="filter()===k" [attr.data-filter]="k" (click)="filter.set(k)">{{ t().cases.filters[k] }}</button> }</div>
      <div class="case-grid" id="case-grid">@for (p of caseItems(); track p.id) { <article class="card case-card"><span class="case-cat">{{ p.catLabel }}</span><h3>{{ p.title }}</h3><p class="case-org">{{ p.org }}</p><div class="case-body"><h4 class="case-label">{{ t().cases.tabScope }}</h4><p>{{ p.scope }}</p></div><div class="case-body impact"><h4 class="case-label">{{ t().cases.tabImpact }}</h4><p>{{ p.impact }}</p></div><div class="tag-row">@for (tool of p.tools.slice(0,3); track tool) { <span class="tag">{{ tool }}</span> }</div></article> }</div>
    </section>

    <section class="block reveal" id="expertise">
      <span class="kicker">{{ t().exp.kicker }}</span>
      <h2 class="title">{{ t().exp.title }}</h2>
      <p class="lead">{{ t().exp.lead }}</p>
      <div class="exp-grid" id="exp-grid">@for (e of t().exp.items; track e[0]; let i = $index) { <article class="card exp-card"><div class="exp-head"><span class="exp-ico" [innerHTML]="expIcons[i]"></span><h3>{{ e[0] }}</h3></div><p>{{ e[1] }}</p></article> }</div>
    </section>

    <section class="block reveal" id="journey">
      <span class="kicker">{{ t().journey.kicker }}</span>
      <h2 class="title">{{ t().journey.title }}</h2>
      <p class="lead">{{ t().journey.lead }}</p>
      <div class="timeline" id="timeline">@for (j of t().journey.items; track j[0]+j[1]) { <article class="mile" [class.now]="j[4]==='now'"><span class="when">{{ j[0] }}</span><h3>{{ j[1] }}@if (j[4] && j[4]!=='now') { <span class="gpa">{{ j[4] }}</span> }</h3><p class="org">{{ j[2] }}</p><p>{{ j[3] }}</p></article> }</div>
    </section>

    <section class="block reveal" id="skills">
      <span class="kicker">{{ t().skills.kicker }}</span>
      <h2 class="title">{{ t().skills.title }}</h2>
      <p class="lead">{{ t().skills.lead }}</p>
      <div class="skill-grid" id="skill-grid">@for (g of t().skills.groups; track g[0]) { <article class="card skill-card"><h3>{{ g[0] }}</h3><div class="tag-row">@for (s of g[1]; track s) { <span class="tag">{{ s }}</span> }</div></article> }</div>
    </section>

    <section class="block reveal" id="beyond">
      <span class="kicker">{{ t().beyond.kicker }}</span>
      <h2 class="title">{{ t().beyond.title }}</h2>
      <p class="lead">{{ t().beyond.lead }}</p>
      <div class="beyond-grid" id="beyond-grid">@for (b of t().beyond.items; track b[1]) { <article class="card beyond-card"><span class="when">{{ b[0] }}</span><h3>{{ b[1] }}</h3><p>{{ b[2] }}</p></article> }</div>
    </section>

    <section class="block reveal" id="contact">
      <div class="contact-box">
        <h2>{{ t().contact.title }}</h2>
        <p>{{ t().contact.lead }}</p>
        <div class="contact-actions">
          <a class="btn btn-white" href="mailto:sheilla.anjani@gmail.com">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 7L22 7"/></svg>
            <span>{{ t().contact.email }}</span></a>
          <a class="btn btn-outline-w" [href]="waLink()" id="wa-contact" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z"/></svg>
            WhatsApp</a>
          <span class="btn btn-outline-w disabled" aria-disabled="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.7 4.8 6.1V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>
            <span>{{ t().contact.linkedin }}</span></span>
          <button class="btn btn-outline-w" type="button" id="open-cv-2" (click)="openCv()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5M4 20h16"/></svg>
            <span>{{ t().hero.ctaCv }}</span></button>
        </div>
        <p class="contact-meta">{{ t().contact.meta }}</p>
      </div>
    </section>
    <footer><span>{{ t().footer }}</span></footer>
  </div>

</main>

<button id="to-top" type="button" aria-label="Kembali ke atas" [class.show]="showTop()" (click)="toTop()">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5m0 0-6 6m6-6 6 6"/></svg>
</button>

<div class="modal" id="cv-modal" role="dialog" aria-modal="true" aria-labelledby="cv-title" [class.open]="cvOpen()" (click)="onModalClick($event)">
  <div class="modal-box">
    <div class="modal-head">
      <div><h3 id="cv-title">{{ t().cv.title }}</h3><p class="note" id="cv-sub">{{ t().cv.sub }}</p></div>
      <button class="icon-btn" type="button" id="close-cv" aria-label="Close" (click)="closeCv()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <div class="cv-sheet" id="cv-sheet">@for (l of cvHtmlLines(); track $index) { @if (l.kind==='name') { <div style="font-size:19px;font-weight:800;color:var(--plum)">{{ l.text }}</div> } @else if (l.kind==='head') { <h4>{{ l.text }}</h4> } @else if (l.kind==='line') { <p style="margin:3px 0">{{ l.text }}</p> } }</div>
    <div class="modal-actions">
      <button class="btn btn-primary" type="button" id="download-cv" (click)="downloadCv()">{{ t().cv.download }}</button>
      <button class="btn btn-ghost" type="button" id="close-cv-2" (click)="closeCv()">{{ t().cv.close }}</button>
    </div>
  </div>
</div>`,
})
export class App {
  private readonly destroyRef = inject(DestroyRef);
  private readonly sanitizer = inject(DomSanitizer);
  readonly expIcons: SafeHtml[] = [
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v6h6M9 13h6M9 17h6"/></svg>',
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5"/><circle cx="17.5" cy="9" r="2.8"/><path d="M16 15.2c2.8.2 4.8 1.7 5.5 4.8"/></svg>'
].map((s: string) => this.sanitizer.bypassSecurityTrustHtml(s));
  readonly lang = signal<Lang>('en');
  readonly filter = signal('all');
  readonly loaderDone = signal(false);
  readonly cvOpen = signal(false);
  readonly showTop = signal(false);
  readonly activeSection = signal('');
  readonly t = computed(() => (this.lang() === 'en' ? CONTENT_EN : CONTENT_ID));
  readonly navItems = computed(() => this.t().nav);
  readonly filterKeys = computed(() => Object.keys(this.t().cases.filters));
  readonly caseItems = computed(() => this.t().cases.items.filter((p) => this.filter() === 'all' || p.cat === this.filter()));
  readonly waLink = computed(() => 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(this.t().waPrefill));
  readonly cvHtmlLines = computed(() => this.cvLines().map((l, i) =>
    i === 0 ? { kind: 'name', text: l } : l === '' ? { kind: 'blank', text: l } : /^[A-Z][A-Z &]+$/.test(l) ? { kind: 'head', text: l } : { kind: 'line', text: l.trim() }));

  constructor() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => this.hideLoader(), reduced ? 60 : 650);
    const onScroll = () => this.showTop.set(window.scrollY > 600);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') this.closeCv(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKey);
    this.destroyRef.onDestroy(() => { clearTimeout(timer); window.removeEventListener('scroll', onScroll); document.removeEventListener('keydown', onKey); });
    requestAnimationFrame(() => { this.observeReveals(reduced); this.observeSections(); });
  }

  setLang(lang: Lang): void { this.lang.set(lang); document.documentElement.lang = lang; }
  openCv(): void { this.cvOpen.set(true); }
  closeCv(): void { this.cvOpen.set(false); }
  onModalClick(e: MouseEvent): void { if (e.target === e.currentTarget) this.closeCv(); }
  hideLoader(): void { this.loaderDone.set(true); }
  toTop(): void { const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); }

  cvLines(): string[] {
    const t = this.t(); const lines: string[] = [];
    lines.push('SHEILLA ANJANI');
    lines.push('Senior Quality Assurance \u00b7 ' + t.hero.location + ' \u00b7 sheilla.anjani@gmail.com');
    lines.push(''); lines.push(t.cv.summary.toUpperCase()); lines.push(t.hero.desc); lines.push('');
    lines.push(t.cv.skills.toUpperCase());
    t.skills.groups.forEach((g) => lines.push(g[0] + ': ' + g[1].join(', ')));
    lines.push(''); lines.push(t.cv.experience.toUpperCase());
    [...t.journey.items.slice(1)].reverse().forEach((j) => { lines.push(j[1] + ' \u2014 ' + j[2] + ' (' + j[0] + ')'); lines.push('  ' + j[3]); });
    lines.push(''); lines.push(t.cv.education.toUpperCase());
    [t.journey.items[0]].forEach((j) => { lines.push(j[1] + (j[4] && j[4] !== 'now' ? ' \u00b7 ' + j[4] : '') + ' \u2014 ' + j[2] + ' (' + j[0] + ')'); lines.push('  ' + j[3]); });
    return lines;
  }

  downloadCv(): void {
    const blob = new Blob([this.cvLines().join('\n')], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'CV-ATS-Sheilla-Anjani-' + this.lang().toUpperCase() + '.txt';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  // A nav click only scrolls (native anchor). It never sets the active tab:
  // scroll position is the single source of truth, so a click followed by a
  // scroll can never leave two tabs looking active. Blur drops the focus
  // ring that otherwise lingers on the clicked tab.
  onNavClick(e: MouseEvent): void { (e.currentTarget as HTMLElement).blur(); }

  private observeSections(): void {
    const ids = this.navItems().map((n) => n[0]);
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    let ticking = false;
    const update = () => {
      ticking = false;
      const probeY = window.innerHeight * 0.35;
      const positions = els.map((el) => ({ id: el.id, top: el.getBoundingClientRect().top }));
      this.activeSection.set(pickActiveSection(positions, probeY));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    this.destroyRef.onDestroy(() => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); });
    update();
  }

  private observeReveals(reduced: boolean): void {
    const els = document.querySelectorAll('.reveal:not(.visible)');
    if (reduced || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('visible')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); } });
    }, { rootMargin: '0px 0px -45% 0px', threshold: 0 });
    els.forEach((el) => io.observe(el));
    setTimeout(() => document.querySelectorAll('.reveal:not(.visible)').forEach((el) => { if (el.getBoundingClientRect().height > 0) el.classList.add('visible'); }), 4500);
  }
}
