# Sheilla Portfolio — Beyond the Test Case

Project Angular 21 (Signals, Zoneless, standalone, Tailwind CSS v4) hasil rakitan
prototipe `prototipe-dummy-cv-personal-branding.html` (2026-12-18), mengikuti
skill `angular_21_clean_room_frontend` dan keputusan penyelarasan 2026-12-29.
Satu halaman, tanpa router dan tanpa HTTP.

## Menjalankan

```bash
npm install
npm start        # dev server
npm run build    # build produksi ke dist/sheilla-portfolio/browser
npm test         # Vitest (unit test paritas konten EN/ID)
```

## Struktur

- `src/app/data/content.en.ts` / `content.id.ts` — seluruh teks, key berjenjang
  per fitur, paritas dua bahasa wajib. Di sinilah data diganti setelah balasan client.
- `src/app/data/portfolio-content.model.ts` — model konten + konstanta kontak.
- `src/app/data/language.service.ts` — pengalih bahasa runtime (Signal).
- `src/app/sections/` — satu komponen standalone per section (D6): header, hero,
  whos-me, how-i-work, case-studies, expertise, journey, skills, beyond-work, contact.
- `src/styles.css` — token CSS (purple #6D28D9, plum, lavender) dibaca Tailwind v4.

## Status: HOLD client, placeholder

Isi saat ini placeholder dari prototipe, **belum** data final. Menunggu balasan
Sheilla (hold D1–D16): konfirmasi studi kasus (ruang lingkup, peran, tools, hasil,
nama perusahaan, batas NDA), audit skill, foto formal-casual, LinkedIn resmi,
swatch warna final, dan kontak final. Jangan diterbitkan sebagai klaim final
sebelum konfirmasi itu. Tandai pencarian `TODO(Sheilla)` di source.
