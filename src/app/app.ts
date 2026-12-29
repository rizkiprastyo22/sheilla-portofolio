import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { CONTENT_EN } from './data/content.en';
import { CONTENT_ID } from './data/content.id';
import { PRESENT_NAV, WA_NUMBER } from './data/portfolio-content.model';

type Lang = 'en' | 'id';
type Mode = 'proto' | 'present';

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
    <div class="mode-switch" role="tablist" aria-label="Mode tampilan">
      <button type="button" id="mode-proto" [class.active]="mode()==='proto'" (click)="setMode('proto')">Prototipe</button>
      <button type="button" id="mode-present" [class.active]="mode()==='present'" (click)="setMode('present')">Bahan Presentasi</button>
    </div>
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
      <span class="icon-btn disabled" aria-label="LinkedIn menunggu tautan resmi client" title="LinkedIn — menunggu tautan resmi">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.7 4.8 6.1V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>
      </span>
    </div>
  </div>
  <nav class="subnav" aria-label="Navigasi bagian">
    <div class="subnav-in" id="subnav">@for (n of navItems(); track n[0]) { <a [href]="'#' + n[0]">{{ n[1] }}</a> }</div>
  </nav>
</header>

<main id="top">
<!-- ================= PROTOTYPE ================= -->
<div id="view-proto">
  <div class="wrap">
    <section class="hero reveal visible" id="hero">
      <div class="hero-grid">
        <div>
          <span class="status-pill"><i></i><span>{{ t().hero.status }}</span></span>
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
            <span>{{ t().hero.location }}</span><span class="sep"></span>
            <a href="mailto:sheilla.anjani@gmail.com" style="font-weight:800">sheilla.anjani@gmail.com</a><span class="sep"></span>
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
          <div class="chip-cloud" id="who-chips">@for (c of t().who.chips; track c) { <span class="tag">{{ c }}</span> }</div>
        </div>
        <div class="values" id="who-values">@for (v of t().who.values; track v[0]) { <div class="value"><h3>{{ v[0] }}</h3><p>{{ v[1] }}</p></div> }</div>
      </div>
    </section>

    <section class="block reveal" id="how">
      <span class="kicker">{{ t().how.kicker }}</span>
      <h2 class="title">{{ t().how.title }}</h2>
      <p class="lead">{{ t().how.lead }}</p>
      <div class="steps" id="how-steps" style="margin-top:44px">@for (s of t().how.steps; track s[0]) { <article class="card step"><span class="num">{{ s[0] }}</span><h3>{{ s[1] }}</h3><p>{{ s[2] }}</p><p class="plain">{{ s[3] }}</p></article> }</div>
    </section>

    <section class="block reveal" id="cases">
      <span class="kicker">{{ t().cases.kicker }}</span>
      <h2 class="title">{{ t().cases.title }}</h2>
      <p class="lead">{{ t().cases.lead }}</p>
      <div class="filter-bar" id="filter-bar" role="group" aria-label="Filter case studies">@for (k of filterKeys(); track k) { <button type="button" class="filter-btn" [class.active]="filter()===k" [attr.data-filter]="k" (click)="filter.set(k)">{{ t().cases.filters[k] }}</button> }</div>
      <div class="case-grid" id="case-grid">@for (p of caseItems(); track p.id) { <article class="card case-card"><span class="case-cat">{{ p.catLabel }}</span><h3>{{ p.title }}</h3><p class="case-org">{{ p.org }}</p><div class="case-toggle" role="group"><button type="button" [class.active]="cardMode(p.id)==='scope'" (click)="setCardMode(p.id,'scope')">{{ t().cases.tabScope }}</button><button type="button" [class.active]="cardMode(p.id)==='impact'" (click)="setCardMode(p.id,'impact')">{{ t().cases.tabImpact }}</button></div><div class="case-body" [class.impact]="cardMode(p.id)==='impact'">{{ cardMode(p.id)==='scope' ? p.scope : p.impact }}</div><div class="tag-row">@for (tool of p.tools.slice(0,3); track tool) { <span class="tag">{{ tool }}</span> }</div></article> }</div>
      <div class="draft-note"><b>⚠</b><span>{{ t().cases.note }}</span></div>
    </section>

    <section class="block reveal" id="expertise">
      <span class="kicker">{{ t().exp.kicker }}</span>
      <h2 class="title">{{ t().exp.title }}</h2>
      <p class="lead">{{ t().exp.lead }}</p>
      <div class="exp-grid" id="exp-grid">@for (e of t().exp.items; track e[0]; let i = $index) { <article class="card exp-card"><span class="exp-ico" [innerHTML]="expIcons[i]"></span><div><h3>{{ e[0] }}</h3><p>{{ e[1] }}</p><p class="plain">{{ e[2] }}</p></div></article> }</div>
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
      <div class="draft-note"><b>⚠</b><span>{{ t().skills.note }}</span></div>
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
</div>

<!-- ================= PRESENTATION ================= -->
<div id="view-present">
  <div class="wrap">
    <section class="pres-hero reveal visible" id="p-open">
      <span class="kicker">Bahan Presentasi ke Client</span>
      <h1 style="margin-top:12px">Dari CV online menjadi <span class="hl">personal branding</span> Sheilla Anjani</h1>
      <p class="lead">Halaman ini panduan Anda saat presentasi: urutan bicara, visual yang ditunjukkan, kalimat siap ucap, dan daftar persetujuan yang perlu diminta. Prototipe hasil rombak ada di tab <b>Prototipe</b> di atas — buka tab itu saat demo, kembali ke sini saat menjelaskan keputusan.</p>
      <div class="howto">
        <div class="card"><div class="step-no">1</div><h3>Buka dengan perubahan besar</h3><p>Tunjukkan perbandingan sebelum–sesudah, lalu demo prototipe dari Hero sampai Kontak.</p></div>
        <div class="card"><div class="step-no">2</div><h3>Jelaskan keputusan, bukan fitur</h3><p>Setiap revisi client sudah diterjemahkan jadi keputusan D1–D16. Minta persetujuan per kelompok, bukan per detail kecil.</p></div>
        <div class="card"><div class="step-no">3</div><h3>Tutup dengan yang dibutuhkan</h3><p>Foto, LinkedIn, konfirmasi studi kasus, swatch warna, dan baseline. Tanpa itu rilis final belum bisa dinyatakan selesai.</p></div>
      </div>
      <div class="say">
        <p>“Terima kasih atas semua masukannya kemarin. Dari masukan itu, kami membaca satu perubahan besar: yang Anda butuhkan bukan CV yang dipindahkan ke website, melainkan halaman personal branding — tempat orang mengenal siapa Anda, bagaimana Anda bekerja, dan bukti kualitas kerja Anda, lalu mudah menghubungi Anda atau mengunduh CV formalnya.”</p>
        <p>“Hari ini saya tunjukkan hasil rombaknya, keputusan di baliknya, dan hal-hal yang masih butuh persetujuan serta kiriman dari Anda sebelum rilis.”</p>
      </div>
    </section>

    <section class="block reveal" id="p-change">
      <span class="kicker">1 · Perubahan Besar</span>
      <h2 class="title">Bukan lagi CV online</h2>
      <p class="lead">Ini pesan terpenting presentasi. Kalau client memahami ini, keputusan berikutnya terasa masuk akal.</p>
      <div class="ba">
        <div class="ba-card ba-old">
          <div class="ba-label">Prototipe lama</div>
          <h3>Daftar riwayat kerja</h3>
          <ul>
            <li>Dibaca seperti CV yang dipindah ke web</li>
            <li>Pengalaman dan pendidikan mendominasi</li>
            <li>Kontak baru ketemu di paling bawah</li>
            <li>Belum ada tema personal yang melekat</li>
            <li>Perekrut harus menggali sendiri keahlian utama</li>
          </ul>
        </div>
        <div class="ba-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg></div>
        <div class="ba-card ba-new">
          <div class="ba-label">Hasil rombak</div>
          <h3>Cerita profesional Sheilla</h3>
          <ul>
            <li>Tema melekat: <b>Beyond the Test Case</b></li>
            <li>10 detik pertama: role QA dan keahlian utama terbaca</li>
            <li>Alur mengenal → cara kerja → bukti → journey → kontak</li>
            <li>Kontak ringkas di atas, kontak lengkap di bawah</li>
            <li>CV ATS 1 halaman tetap ada sebagai dokumen formal pendamping</li>
          </ul>
        </div>
      </div>
      <div class="say"><p>“CV formal Anda tidak hilang. Ia tetap ada sebagai dokumen ATS satu halaman tanpa foto untuk dilampirkan ke lamaran. Website ini tugasnya berbeda: membuat orang yang membuka link Anda langsung paham siapa Anda dan kenapa Anda layak diajak bicara.”</p></div>
    </section>

    <section class="block reveal" id="p-map">
      <span class="kicker">2 · Revisi Client → Tindakan</span>
      <h2 class="title">Semua masukan Anda sudah kami tindaklanjuti</h2>
      <p class="lead">Tunjukkan tabel ini bila client bertanya “masukan saya yang itu bagaimana?” — setiap baris bisa didemokan langsung di tab Prototipe.</p>
      <div class="map-table">
        <div class="map-row head-row"><div class="map-head">Yang Anda minta</div><div class="map-head">Yang kami ubah</div></div>
        <div class="map-row"><div>Pengunjungnya semua orang, bukan hanya tim rekrutmen</div><div>Narasi dibuat personal dan mudah dipahami non-QA, tetapi tombol aksinya tetap jelas untuk perekrut: studi kasus, unduh CV, WhatsApp, email.</div></div>
        <div class="map-row"><div>Role dan keahlian utama langsung terbaca</div><div>Hero menampilkan nama, Senior Quality Assurance, tema, dan ringkasan pengalaman dalam satu layar pertama.</div></div>
        <div class="map-row"><div>Summary “who’s me” dan milestone pendidikan sampai karier</div><div>Ada section Who’s Me, dan milestone lengkap tampil sebagai Journey dari SMAN 1 Surakarta sampai pekerjaan sekarang.</div></div>
        <div class="map-row"><div>Kontak dipindah ke atas, back to top tetap ada</div><div>Kontak ringkas di header dan hero, section kontak lengkap tetap di bawah setelah bukti dibaca, tombol kembali ke atas melayang.</div></div>
        <div class="map-row"><div>Profesional tetapi cheerful, santai, ramah, warna soft, light mode</div><div>Light mode penuh, purple sebagai aksen, plum untuk teks, lavender untuk permukaan kartu, kanvas off-white. Swatch hex ditunjukkan untuk persetujuan Anda.</div></div>
        <div class="map-row"><div>Studi kasus 4–6, aman NDA, ada filter, maks 3 tools</div><div>4 studi kasus dari data yang ada, filter Manual &amp; Functional / API &amp; Database / Web &amp; UI, tab Yang Diuji ↔ Hasil &amp; Dampak, maksimal 3 tools per kartu.</div></div>
        <div class="map-row"><div>Pembagian testing dijelaskan lebih rinci</div><div>Section Expertise menjelaskan empat area testing dengan bahasa awam, hanya dari skill yang benar-benar ada di data Anda.</div></div>
        <div class="map-row"><div>Hanya skill yang benar-benar dikuasai</div><div>Tidak ada automation, Playwright, atau Vitest yang ditambahkan. Setiap skill akan diaudit statusnya bersama Anda sebelum rilis.</div></div>
        <div class="map-row"><div>Tidak ada angka dampak tanpa bukti</div><div>Dampak ditulis kualitatif. Angka yang tampil hanya yang sudah ada di data: 4 tahun pengalaman dan GPA 3.57.</div></div>
        <div class="map-row"><div>CV ATS EN/ID satu halaman tanpa foto</div><div>Tombol Download CV membuka pratinjau CV ATS dan bisa diunduh, bahasa mengikuti toggle EN/ID.</div></div>
        <div class="map-row"><div>Ingin tahu jumlah kunjungan</div><div>Analytics dasar tanpa CMS: kunjungan, unduhan CV, klik WhatsApp dan LinkedIn. CMS tidak dibutuhkan untuk menghitung kunjungan.</div></div>
        <div class="map-row"><div>Ingin menambah konten lain</div><div>Rilis pertama memuat Beyond Work ringan dari mentoring, tutor, dan aktivitas akademik yang sudah terbukti. Konten berkala seperti blog masuk tahap berikutnya lewat change request.</div></div>
      </div>
    </section>

    <section class="block reveal" id="p-story">
      <span class="kicker">3 · Urutan Cerita</span>
      <h2 class="title">Sembilan section, satu alur</h2>
      <p class="lead">Demo prototipe mengikuti urutan ini. Jelaskan alasan urutannya, bukan sekadar membacakan isinya.</p>
      <div class="flow">
        <div class="node">Hero<small>siapa + tema + kontak</small></div><span class="arr">→</span>
        <div class="node">Who’s Me<small>mengenal Sheilla</small></div><span class="arr">→</span>
        <div class="node">How I Work<small>prinsip kerja</small></div><span class="arr">→</span>
        <div class="node">Studi Kasus<small>bukti kerja</small></div><span class="arr">→</span>
        <div class="node">Expertise<small>area testing</small></div><span class="arr">→</span>
        <div class="node">Journey<small>pendidikan → karier</small></div><span class="arr">→</span>
        <div class="node">Skills<small>tools terkurasi</small></div><span class="arr">→</span>
        <div class="node">Beyond Work<small>sisi mentoring</small></div><span class="arr">→</span>
        <div class="node">Kontak<small>aksi perekrut</small></div>
      </div>
      <div class="say">
        <p>“Urutannya sengaja seperti berkenalan dengan orang: kenal dulu, paham cara kerjanya, lihat buktinya, baru baca perjalanan dan detail pendukungnya. Milestone pendidikan sampai karier tetap tampil lengkap sebagai Journey, hanya tidak memotong cerita di awal.”</p>
        <p>“Semua pengalaman Anda tetap ada, tetapi dikurasi. Personal branding yang kuat bukan yang paling panjang, melainkan yang paling mudah diingat.”</p>
      </div>
    </section>

    <section class="block reveal" id="p-decisions">
      <span class="kicker">4 · Baseline Keputusan</span>
      <h2 class="title">16 keputusan yang kami usulkan untuk disetujui</h2>
      <p class="lead">Sampaikan per kelompok. Bila client keberatan pada satu poin, catat nomornya — daftar konfirmasi bernomor A1–F23 di dokumen baseline dipakai untuk balasan tertulisnya.</p>
      <div class="dec-groups">
        <div class="card dec-group">
          <h3><span class="dot"></span>Arah &amp; audiens</h3>
          <div class="dec"><span class="code">D1</span><span><b>Identitas profesional mandiri</b> yang tetap mengarah ke peluang kerja, bukan sekadar pelengkap CV dan belum platform konten.</span></div>
          <div class="dec"><span class="code">D2</span><span><b>Perekrut audiens konversi</b>, relasi profesional dan pengunjung umum audiens narasi.</span></div>
          <div class="dec"><span class="code">D3</span><span><b>Tema: Beyond the Test Case</b> — Looking beyond bugs, focusing on better solutions.</span></div>
        </div>
        <div class="card dec-group">
          <h3><span class="dot"></span>Struktur &amp; isi</h3>
          <div class="dec"><span class="code">D4</span><span><b>Struktur disusun ulang</b> jadi cerita personal branding, prototipe lama jadi fondasi konten dan visual.</span></div>
          <div class="dec"><span class="code">D5</span><span><b>Kontak ringkas di header/hero</b> plus kontak lengkap di bawah dan back to top.</span></div>
          <div class="dec"><span class="code">D6</span><span><b>Urutan 9 section</b> dari Hero sampai Kontak seperti alur di atas.</span></div>
          <div class="dec"><span class="code">D7</span><span><b>Beyond Work ringan</b> dari mentoring, tutor, aktivitas akademik, dan sisi personal yang aman.</span></div>
        </div>
        <div class="card dec-group">
          <h3><span class="dot"></span>Bukti &amp; keamanan klaim</h3>
          <div class="dec"><span class="code">D8</span><span><b>Setiap studi kasus wajib konfirmasi Anda</b>: ruang lingkup, peran, tools, hasil, dampak, angka, nama perusahaan, batas NDA.</span></div>
          <div class="dec"><span class="code">D9</span><span><b>Dampak kualitatif utama</b>, angka hanya dengan bukti dan konteks jelas, GPA tetap tampil.</span></div>
          <div class="dec"><span class="code">D10</span><span><b>Audit tiap skill</b>: dipakai di pekerjaan, pernah dipakai, sedang dipelajari, atau tidak dicantumkan.</span></div>
        </div>
        <div class="card dec-group">
          <h3><span class="dot"></span>Visual, aset &amp; rilis</h3>
          <div class="dec"><span class="code">D11</span><span><b>Purple #6D28D9 aksen</b>, plum teks, lavender permukaan, off-white kanvas, swatch hex disetujui dulu.</span></div>
          <div class="dec"><span class="code">D12</span><span><b>Rilis final menunggu</b> foto formal-casual dan LinkedIn resmi dari Anda.</span></div>
          <div class="dec"><span class="code">D13</span><span><b>Analytics dasar tanpa CMS</b> untuk kunjungan, unduhan CV, klik WhatsApp dan LinkedIn.</span></div>
          <div class="dec"><span class="code">D14</span><span><b>Domain pribadi milik Anda</b>, hosting gratis HTTPS, akun atas nama Anda.</span></div>
          <div class="dec"><span class="code">D15</span><span><b>Baseline kontak perekrut dicatat</b> sebelum rilis, target 3 bulan disepakati, atribusi dari analytics dan template WhatsApp.</span></div>
          <div class="dec"><span class="code">D16</span><span><b>MoSCoW rilis pertama dikunci</b>, konten tambahan setelah itu masuk change request.</span></div>
        </div>
      </div>
    </section>

    <section class="block reveal" id="p-color">
      <span class="kicker">5 · Warna &amp; Personal Theme</span>
      <h2 class="title">Swatch hex untuk persetujuan client</h2>
      <p class="lead">Client meminta melihat hex code sebelum warna dikunci. Tunjukkan palet ini, lalu tanyakan apakah purple ini sudah terasa “Sheilla” atau perlu digeser.</p>
      <div class="swatches">
        <div class="swatch"><div class="chip" style="background:#6d28d9"></div><div class="meta"><b>Purple — aksen utama</b><code>#6D28D9</code><p>Tombol aksi, highlight, dan elemen yang harus diingat.</p></div></div>
        <div class="swatch"><div class="chip" style="background:#2e1065"></div><div class="meta"><b>Plum — teks utama</b><code>#2E1065</code><p>Judul dan teks penting, tegas tetapi tetap hangat.</p></div></div>
        <div class="swatch"><div class="chip" style="background:#8b5cf6"></div><div class="meta"><b>Violet — aksen pendukung</b><code>#8B5CF6</code><p>Garis, ikon, dan detail cheerful secukupnya.</p></div></div>
        <div class="swatch"><div class="chip" style="background:#ede9fe"></div><div class="meta"><b>Lavender — permukaan</b><code>#EDE9FE</code><p>Latar kartu dan label, memberi kesan soft.</p></div></div>
        <div class="swatch"><div class="chip" style="background:#f5f3ff;border-bottom:1px solid var(--line)"></div><div class="meta"><b>Lavender muda</b><code>#F5F3FF</code><p>Permukaan section dan area penekanan ringan.</p></div></div>
        <div class="swatch"><div class="chip" style="background:#fcfbff;border-bottom:1px solid var(--line)"></div><div class="meta"><b>Off-white — kanvas</b><code>#FCFBFF</code><p>Latar halaman light mode, bersih dan ramah.</p></div></div>
      </div>
      <div class="say"><p>“Purple-nya kami pertahankan sebagai aksen supaya tetap profesional dan mudah diingat, tetapi porsinya dikurangi dan dipasangkan lavender serta off-white supaya terasa soft dan cheerful, tidak berat. Silakan dilihat hex-nya — bila ada warna yang ingin digeser, sekarang saat paling tepat sebelum desain final dikunci.”</p></div>
    </section>

    <section class="block reveal" id="p-guard">
      <span class="kicker">6 · Yang Sengaja Tidak Kami Klaim</span>
      <h2 class="title">Keamanan klaim itu bagian dari branding</h2>
      <p class="lead">Bagian ini membangun kepercayaan: website yang jujur melindungi client saat interview dan melindungi pekerjaan saat ini dari risiko NDA.</p>
      <div class="guard">
        <div class="card">
          <span class="tagline">Studi kasus · D8</span>
          <h3 style="margin-top:8px">Konfirmasi sebelum tampil</h3>
          <p>Empat studi kasus saat ini memakai data yang sudah ada. Sebelum rilis, Anda mengonfirmasi tiap kartu:</p>
          <ul><li>Ruang lingkup dan peran Anda</li><li>Tools yang benar-benar dipakai</li><li>Hasil dan dampak yang boleh dibuka</li><li>Nama perusahaan dan batas NDA</li></ul>
        </div>
        <div class="card">
          <span class="tagline">Angka · D9</span>
          <h3 style="margin-top:8px">Tanpa angka karangan</h3>
          <p>Jumlah bug tidak otomatis berarti kualitas QA lebih baik, jadi angka semacam itu tidak kami tampilkan tanpa periode, cakupan, dan peran yang jelas.</p>
          <ul><li>Dampak ditulis kualitatif</li><li>Angka hanya dengan bukti</li><li>GPA 3.57 tetap tampil sesuai permintaan</li></ul>
        </div>
        <div class="card">
          <span class="tagline">Skill · D10</span>
          <h3 style="margin-top:8px">Hanya yang dikuasai</h3>
          <p>Tools yang belum terkonfirmasi tidak ditambahkan, supaya tidak menjadi pertanyaan interview yang sulit dijawab.</p>
          <ul><li>Manual testing, Postman, PL/SQL, PostgreSQL</li><li>Flowchart dan dokumentasi hasil uji</li><li>Status tiap skill diaudit bersama Anda</li></ul>
        </div>
      </div>
      <div class="say"><p>“Kami sengaja tidak menambahkan automation atau angka dampak yang belum ada buktinya. Website ini akan dibaca perekrut dan bisa ditanyakan saat interview, jadi semua yang tampil harus bisa Anda pertahankan dengan tenang.”</p></div>
    </section>

    <section class="block reveal" id="p-needs">
      <span class="kicker">7 · Yang Dibutuhkan dari Client</span>
      <h2 class="title">Daftar kiriman dan persetujuan</h2>
      <p class="lead">Sampaikan sebagai daftar belanja yang jelas, urut dari yang menghalangi rilis. Prototipe tetap bisa direvisi sambil menunggu kiriman ini.</p>
      <div class="need-list">
        <div class="need"><span class="prio prio-block">Menghalangi rilis</span><div><h3>Foto formal-casual final</h3><p>Elemen personal utama di Hero. Saat ini tempatnya placeholder berlabel menunggu aset, bukan foto orang lain.</p></div></div>
        <div class="need"><span class="prio prio-block">Menghalangi rilis</span><div><h3>Tautan LinkedIn resmi</h3><p>Tombol LinkedIn saat ini nonaktif sebagai placeholder sampai URL resmi diterima.</p></div></div>
        <div class="need"><span class="prio prio-block">Menghalangi rilis</span><div><h3>Konfirmasi 4 studi kasus</h3><p>Ruang lingkup, peran, tools, hasil, dampak, angka yang boleh dibuka, nama perusahaan, dan batas NDA per kartu.</p></div></div>
        <div class="need"><span class="prio prio-approve">Persetujuan</span><div><h3>Swatch warna hex</h3><p>Setujui palet purple, plum, lavender, dan off-white di atas, atau sampaikan warna yang ingin digeser.</p></div></div>
        <div class="need"><span class="prio prio-approve">Persetujuan</span><div><h3>Audit status skill</h3><p>Tandai tiap skill: dipakai di pekerjaan, pernah dipakai, sedang dipelajari, atau tidak dicantumkan.</p></div></div>
        <div class="need"><span class="prio prio-approve">Persetujuan</span><div><h3>Baseline keputusan D1–D16</h3><p>Balas per nomor pada daftar konfirmasi A1–F23, atau cukup tulis “OK, baseline disetujui” bila semuanya sesuai.</p></div></div>
        <div class="need"><span class="prio prio-later">Menjelang rilis</span><div><h3>Domain pribadi dan akun hosting</h3><p>Domain atas nama Anda, hosting gratis dengan HTTPS, akun analytics juga atas nama Anda agar aset tidak terkunci di developer.</p></div></div>
        <div class="need"><span class="prio prio-later">Menjelang rilis</span><div><h3>Baseline kontak perekrut</h3><p>Catat berapa perekrut menghubungi Anda saat ini, supaya kenaikan setelah rilis bisa dibuktikan, bukan sekadar dirasakan.</p></div></div>
      </div>
    </section>

    <section class="block reveal" id="p-measure">
      <span class="kicker">8 · Analytics &amp; Ukuran Keberhasilan</span>
      <h2 class="title">Terukur tanpa CMS, tanpa data pribadi</h2>
      <p class="lead">Luruskan dua hal yang sering tertukar: CMS untuk mengubah isi, analytics untuk menghitung kunjungan dan klik. Rilis pertama hanya butuh yang kedua.</p>
      <div class="funnel">
        <div class="f"><b>Kunjungan</b><span>berapa orang membuka situs</span></div>
        <div class="f"><b>Unduh CV</b><span>berapa yang mengambil CV ATS</span></div>
        <div class="f"><b>Klik WhatsApp</b><span>berapa yang mulai menghubungi</span></div>
        <div class="f"><b>Klik LinkedIn</b><span>berapa yang memeriksa profil</span></div>
      </div>
      <div class="say">
        <p>“Anda bisa melihat berapa orang berkunjung, mengunduh CV, dan mengklik WhatsApp atau LinkedIn, tanpa CMS dan tanpa mengumpulkan data pribadi pengunjung. Pesan WhatsApp dari situs juga memakai template pembuka khusus, jadi Anda tahu pengirim datang dari website.”</p>
        <p>“Keberhasilan 3 bulan kita ukur dari baseline yang dicatat sebelum rilis dan target yang kita sepakati bersama, bukan dari perasaan saja.”</p>
      </div>
    </section>

    <section class="block reveal" id="p-scope">
      <span class="kicker">9 · Batas Rilis Pertama</span>
      <h2 class="title">MoSCoW: yang dikunci, yang menunggu</h2>
      <p class="lead">Ini pagar anti-melebar. Ide baru tetap diterima, tetapi masuk change request dengan dampak scope dan jadwal yang jelas.</p>
      <div class="moscow">
        <div class="mo must"><h3>MUST — rilis pertama</h3><ul><li>9 section cerita personal branding</li><li>Toggle bahasa EN/ID</li><li>4 studi kasus + filter</li><li>Kontak atas, bawah, back to top</li><li>Unduh CV ATS 1 halaman</li><li>Responsif HP, tablet, desktop</li><li>Analytics dasar tanpa CMS</li></ul></div>
        <div class="mo"><h3>SHOULD — bila aset siap</h3><ul><li>Foto formal-casual final</li><li>Tautan LinkedIn resmi</li><li>Domain pribadi + HTTPS</li><li>Template WhatsApp atribusi</li></ul></div>
        <div class="mo"><h3>COULD — tahap berikut</h3><ul><li>Sisi personal Beyond Work yang disetujui</li><li>Studi kasus tambahan terkonfirmasi</li><li>Konten berkala atau blog</li></ul></div>
        <div class="mo wont"><h3>WON’T — bukan sekarang</h3><ul><li>CMS dan login pengelola</li><li>Komentar pengunjung</li><li>Klaim automation belum terkonfirmasi</li><li>Angka dampak tanpa bukti</li></ul></div>
      </div>
      <div class="timeline-steps">
        <div class="tstep"><div class="n">01</div><h3>Client menyetujui</h3><p>Baseline D1–D16 dan swatch warna disetujui atau direvisi per nomor.</p></div>
        <div class="tstep"><div class="n">02</div><h3>Aset dikirim</h3><p>Foto, LinkedIn, konfirmasi studi kasus, dan audit skill diterima.</p></div>
        <div class="tstep"><div class="n">03</div><h3>Finalisasi</h3><p>Placeholder diganti aset asli, copy EN/ID dirapikan, uji HP dan desktop.</p></div>
        <div class="tstep"><div class="n">04</div><h3>Rilis</h3><p>Domain pribadi, HTTPS, analytics aktif, baseline perekrut tercatat.</p></div>
        <div class="tstep"><div class="n">05</div><h3>Ukur 3 bulan</h3><p>Kunjungan, unduhan CV, dan kontak perekrut dibandingkan dengan baseline.</p></div>
      </div>
    </section>

    <section class="block reveal" id="p-qa">
      <span class="kicker">10 · Antisipasi Pertanyaan</span>
      <h2 class="title">Jawaban siap pakai</h2>
      <div class="qa">
        <details><summary>Kenapa kontak ada di atas dan di bawah sekaligus?</summary><p>Di atas untuk perekrut yang sudah yakin dan tidak ingin scroll jauh. Di bawah untuk pengunjung yang baru selesai membaca cerita dan bukti. Dua-duanya mengarah ke email dan WhatsApp yang sama.</p></details>
        <details><summary>Kenapa pengalaman saya tidak ditampilkan semuanya secara panjang?</summary><p>Semuanya tetap ada di Journey dan CV ATS. Di website, yang ditonjolkan adalah bukti terkuat supaya mudah diingat. Halaman yang terlalu panjang terasa seperti CV dan orang berhenti membaca sebelum sampai kontak.</p></details>
        <details><summary>Kenapa tidak ada angka, misalnya jumlah bug yang ditemukan?</summary><p>Karena angka tanpa periode, cakupan, dan peran bisa disalahartikan dan sulit dipertahankan saat interview. Bila Anda punya angka dengan bukti dan konteks jelas, kami tampilkan. GPA tetap tampil sesuai permintaan Anda.</p></details>
        <details><summary>Kenapa analytics tidak butuh CMS?</summary><p>CMS adalah alat mengubah isi website. Analytics adalah alat menghitung kunjungan dan klik. Untuk tahu berapa orang berkunjung dan mengunduh CV, analytics dasar sudah cukup dan jauh lebih ringan dirawat.</p></details>
        <details><summary>Kenapa foto dan LinkedIn masih placeholder?</summary><p>Karena keduanya elemen kepercayaan utama. Kami tidak memakai foto orang lain atau menebak URL LinkedIn. Begitu foto formal-casual dan tautan resmi Anda kirim, placeholder langsung diganti dan rilis final bisa dinyatakan selesai.</p></details>
        <details><summary>Bolehkah nanti menambah blog atau konten lain?</summary><p>Boleh, dan memang disiapkan jalurnya. Rilis pertama dikunci dulu supaya cepat terbit dan terukur, lalu konten berkala masuk change request dengan kebutuhan CMS, jadwal, dan analytics yang dibahas terpisah.</p></details>
        <details><summary>Apakah nama perusahaan saat ini aman ditampilkan?</summary><p>Itu keputusan Anda per studi kasus. Kami tampilkan hanya ruang lingkup, peran, tools, dan dampak yang Anda konfirmasi aman dari sisi NDA. Bila perlu, nama perusahaan bisa digeneralisasi.</p></details>
      </div>
    </section>

    <section class="block reveal" id="p-close" style="padding-bottom:20px">
      <div class="close-box">
        <h2>Penutup: minta persetujuan yang jelas</h2>
        <p>Jangan tutup presentasi dengan “bagaimana menurut Anda?” yang menggantung. Tutup dengan pilihan balasan yang konkret.</p>
        <div class="say">
          <p>“Ringkasnya, website ini berubah dari CV online menjadi personal branding dengan tema Beyond the Test Case, kontak mudah dijangkau, bukti studi kasus yang aman, dan hasil yang bisa diukur selama 3 bulan.”</p>
          <p>“Yang kami butuhkan dari Anda: persetujuan baseline dan warna, foto formal-casual, tautan LinkedIn resmi, konfirmasi empat studi kasus, dan audit skill. Setelah itu kami finalisasi dan siapkan rilis di domain pribadi Anda.”</p>
        </div>
        <div class="reply-opts">
          <div><b>Bila semuanya sesuai</b>Cukup balas: “OK, baseline disetujui” lalu kirim foto dan tautan LinkedIn.</div>
          <div><b>Bila ada yang ingin diubah</b>Balas per nomor pada daftar konfirmasi A1–F23, misalnya “B3 diganti …”, supaya revisinya tercatat rapi.</div>
        </div>
      </div>
    </section>
    <footer>Bahan presentasi dummy-cv · Prototipe memakai data yang sudah ada di dummy-cv.html · Foto, LinkedIn, dan konfirmasi studi kasus menunggu client</footer>
  </div>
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
  readonly mode = signal<Mode>('proto');
  readonly filter = signal('all');
  readonly loaderDone = signal(false);
  readonly cvOpen = signal(false);
  readonly showTop = signal(false);
  private readonly cardModes = signal<Record<string, 'scope' | 'impact'>>({});
  readonly t = computed(() => (this.lang() === 'en' ? CONTENT_EN : CONTENT_ID));
  readonly navItems = computed(() => (this.mode() === 'proto' ? this.t().nav : PRESENT_NAV));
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
    requestAnimationFrame(() => this.observeReveals(reduced));
  }

  setLang(lang: Lang): void { this.lang.set(lang); document.documentElement.lang = lang; }
  setMode(mode: Mode): void {
    this.mode.set(mode);
    document.body.classList.toggle('presenting', mode === 'present');
    window.scrollTo({ top: 0, behavior: 'auto' });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => this.observeReveals(reduced));
  }
  cardMode(id: string): 'scope' | 'impact' { return this.cardModes()[id] ?? 'scope'; }
  setCardMode(id: string, mode: 'scope' | 'impact'): void { this.cardModes.update((m) => ({ ...m, [id]: mode })); }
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
    [...t.journey.items.slice(3)].reverse().forEach((j) => { lines.push(j[1] + ' \u2014 ' + j[2] + ' (' + j[0] + ')'); lines.push('  ' + j[3]); });
    lines.push(''); lines.push(t.cv.education.toUpperCase());
    [t.journey.items[2], t.journey.items[0]].forEach((j) => { lines.push(j[1] + (j[4] && j[4] !== 'now' ? ' \u00b7 ' + j[4] : '') + ' \u2014 ' + j[2] + ' (' + j[0] + ')'); lines.push('  ' + j[3]); });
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
