import { Injectable, computed, signal } from '@angular/core';
import { contentEn } from './content.en';
import { contentId } from './content.id';
import type { Lang, PortfolioContent } from './portfolio-content.model';

// i18n runtime sederhana: data bahasa terpisah dari komponen, ganti tanpa reload.
@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = signal<Lang>('en');
  readonly content = computed<PortfolioContent>(() =>
    this.lang() === 'en' ? contentEn : contentId);

  setLang(lang: Lang): void {
    this.lang.set(lang);
    document.documentElement.lang = lang;
  }
}
