// TODO(Sheilla): isi placeholder persis prototipe, menunggu konfirmasi client (hold D1-D16).
export type Pair = readonly [string, string];
export interface CaseItem { id: string; cat: string; catLabel: string; title: string; org: string; scope: string; impact: string; tools: string[]; }
export interface PortfolioContent {
  brandSub: string; nav: Pair[];
  hero: { status: string; hi: string; desc: string; ctaCases: string; ctaCv: string; location: string };
  photo: { title: string; sub: string }; facts: Pair[];
  who: { kicker: string; title: string; main: string; chips: string[]; values: Pair[] };
  how: { kicker: string; title: string; lead: string; steps: readonly (readonly [string,string,string,string])[] };
  cases: { kicker: string; title: string; lead: string; tabScope: string; tabImpact: string; filters: Record<string,string>; note: string; items: CaseItem[] };
  exp: { kicker: string; title: string; lead: string; items: readonly (readonly [string,string,string])[] };
  journey: { kicker: string; title: string; lead: string; items: readonly (readonly string[])[] };
  skills: { kicker: string; title: string; lead: string; groups: readonly (readonly [string, string[]])[]; note: string };
  beyond: { kicker: string; title: string; lead: string; items: readonly (readonly [string,string,string])[] };
  contact: { title: string; lead: string; email: string; linkedin: string; meta: string };
  footer: string; waPrefill: string;
  cv: { title: string; sub: string; download: string; close: string; summary: string; skills: string; experience: string; education: string };
}
export const WA_NUMBER = "6283865753334"; // TODO(Sheilla): konfirmasi sebelum rilis final
export const PRESENT_NAV: Pair[] = [["p-open","Pembuka"],["p-change","Perubahan Besar"],["p-map","Revisi \u2192 Tindakan"],["p-story","Urutan Cerita"],["p-decisions","Keputusan D1\u2013D16"],["p-color","Warna"],["p-guard","Keamanan Klaim"],["p-needs","Kebutuhan Client"],["p-measure","Analytics"],["p-scope","MoSCoW"],["p-qa","Antisipasi"],["p-close","Penutup"]];
