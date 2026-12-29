// Model konten portofolio. Key berjenjang per fitur (hero.*, cases.*, dst.)
// dengan paritas EN/ID wajib (penyelarasan skill Angular 2026-12-29).
export type Lang = 'en' | 'id';
export type CaseCategory = 'manual' | 'api' | 'web';

export interface CaseStudy {
  id: string; cat: CaseCategory; catLabel: string; title: string; org: string;
  scope: string; impact: string; tools: string[];
}

export interface PortfolioContent {
  brandSub: string;
  nav: { id: string; label: string }[];
  hero: { status: string; hi: string; desc: string; ctaCases: string; ctaCv: string; location: string };
  photo: { title: string; sub: string };
  facts: { label: string; value: string }[];
  who: { kicker: string; title: string; main: string; chips: string[];
         values: { title: string; text: string }[] };
  how: { kicker: string; title: string; lead: string;
         steps: { num: string; title: string; text: string; plain: string }[] };
  cases: { kicker: string; title: string; lead: string; tabScope: string; tabImpact: string;
           filters: Record<'all' | CaseCategory, string>; note: string; items: CaseStudy[] };
  expertise: { kicker: string; title: string; lead: string;
               items: { title: string; text: string; plain: string }[] };
  journey: { kicker: string; title: string; lead: string;
             items: { when: string; title: string; org: string; text: string; badge: string }[] };
  skills: { kicker: string; title: string; lead: string; note: string;
            groups: { title: string; items: string[] }[] };
  beyond: { kicker: string; title: string; lead: string;
            items: { when: string; title: string; text: string }[] };
  contact: { title: string; lead: string; email: string; linkedin: string; meta: string };
  footer: string;
  waPrefill: string;
  cv: { title: string; sub: string; download: string; close: string; summary: string;
        skills: string; experience: string; education: string };
}

// TODO(Sheilla): konfirmasi alamat email, nomor WhatsApp, dan LinkedIn resmi
// sebelum rilis (D12). Nilai di bawah placeholder dari prototipe.
export const CONTACT = {
  email: 'sheilla.anjani@gmail.com',
  whatsappNumber: '6283865753334',
  linkedinUrl: '' // kosong = tampil "coming soon"
} as const;
