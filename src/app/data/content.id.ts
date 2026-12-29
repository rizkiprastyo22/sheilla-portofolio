// TODO(Sheilla): isi placeholder dari prototipe 2026-12-18, menunggu balasan client
// (hold D1-D16). Jangan diterbitkan sebagai klaim final sebelum dikonfirmasi:
// ruang lingkup/peran/tools/hasil studi kasus, audit skill, foto, LinkedIn.
import type { PortfolioContent } from './portfolio-content.model';

export const contentId: PortfolioContent = {
  "brandSub": "Senior Quality Assurance",
  "nav": [
    {
      "id": "whosme",
      "label": "Who's Me"
    },
    {
      "id": "how",
      "label": "Cara Saya Bekerja"
    },
    {
      "id": "cases",
      "label": "Studi Kasus"
    },
    {
      "id": "expertise",
      "label": "Expertise"
    },
    {
      "id": "journey",
      "label": "Journey"
    },
    {
      "id": "skills",
      "label": "Skills"
    },
    {
      "id": "beyond",
      "label": "Beyond Work"
    },
    {
      "id": "contact",
      "label": "Kontak"
    }
  ],
  "hero": {
    "status": "Terbuka untuk Peluang Kerja · Remote-Friendly",
    "hi": "Halo, saya",
    "desc": "Senior Quality Assurance yang menjaga keandalan rilis sistem enterprise, dengan pengalaman 4 tahun dalam pengujian sistem enterprise, verifikasi API dan basis data, serta pengembangan web.",
    "ctaCases": "Lihat Studi Kasus",
    "ctaCv": "Unduh CV ATS",
    "location": "Tangerang Selatan, Indonesia"
  },
  "photo": {
    "title": "Foto segera hadir",
    "sub": "Menunggu foto formal-casual final dari Sheilla. Tidak ada foto stok yang dipakai di sini."
  },
  "facts": [
    {
      "label": "Peran",
      "value": "Senior Quality Assurance"
    },
    {
      "label": "Pengalaman",
      "value": "4 Tahun (Nov 2022 – Sekarang)"
    },
    {
      "label": "Pendidikan",
      "value": "S1 Teknik Informasi UGM · GPA 3.57"
    },
    {
      "label": "Gaya kerja",
      "value": "Kolaboratif & Detail-Oriented"
    }
  ],
  "who": {
    "kicker": "Who's Me",
    "title": "Kualitas adalah kebiasaan tim, bukan pemeriksaan terakhir",
    "main": "Saya <strong>Sheilla Anjani</strong>, lulusan S1 Teknik Informasi <strong>Universitas Gadjah Mada</strong> dengan pengalaman 4 tahun sebagai Senior QA dalam pengujian sistem enterprise, verifikasi API &amp; basis data, serta pengembangan web. Saya antusias di Quality Assurance, terus mempelajari hal baru, dan solid bekerja dalam tim — karena rilis terbaik lahir saat kualitas dibahas sejak awal, bukan diperiksa di akhir.",
    "chips": [
      "Pengujian sistem enterprise",
      "Verifikasi API & basis data",
      "Latar belakang pengembangan web",
      "Mentoring & mengajar",
      "Detail-oriented",
      "Kolaborator tim"
    ],
    "values": [
      {
        "title": "Penasaran lebih dulu",
        "text": "Saya menggali pertanyaan tajam sejak awal, agar kebutuhan yang belum jelas muncul sebelum menjadi defek."
      },
      {
        "title": "Jelas, bebas jargon",
        "text": "Langkah uji dan laporan defek yang langsung bisa ditindaklanjuti developer maupun tim non-teknis."
      },
      {
        "title": "Solusi yang lebih baik",
        "text": "Melihat melampaui bug itu sendiri, ke alur, data, dan keputusan di baliknya."
      }
    ]
  },
  "how": {
    "kicker": "Cara Saya Bekerja",
    "title": "Tiga prinsip di balik setiap rilis",
    "lead": "Pendekatan terstruktur untuk menemukan cacat sistem sejak dini dan menjaga ketepatan jadwal rilis.",
    "steps": [
      {
        "num": "01",
        "title": "Jelas & Bebas Ambiguitas",
        "text": "Menyusun langkah uji dan laporan defek yang langsung dapat ditindaklanjuti oleh developer maupun tim non-teknis.",
        "plain": "Bahasa awamnya: siapa pun yang membaca laporan saya tahu apa yang terjadi, di mana, dan apa yang harus diperbaiki."
      },
      {
        "num": "02",
        "title": "Verifikasi Menyeluruh",
        "text": "Memastikan ketepatan mulai dari tampilan antarmuka, kontrak API, hingga kondisi data di database.",
        "plain": "Bahasa awamnya: yang terlihat di layar harus sama dengan yang benar-benar tersimpan di sistem."
      },
      {
        "num": "03",
        "title": "Adaptif & Kolaboratif",
        "text": "Proaktif menggali kebutuhan sejak awal, terus mempelajari hal baru, dan solid bekerja sama dalam tim.",
        "plain": "Bahasa awamnya: kualitas naik paling cepat saat QA, developer, product, dan bisnis bicara sejak awal."
      }
    ]
  },
  "cases": {
    "kicker": "Studi Kasus",
    "title": "Bukti, bukan janji",
    "lead": "Rangkuman pengalaman pengujian sistem enterprise, validasi API, dan pengembangan web. Geser tiap kartu antara yang diuji dan hasilnya.",
    "tabScope": "Yang Diuji",
    "tabImpact": "Hasil & Dampak",
    "filters": {
      "all": "Semua",
      "manual": "Manual & Functional",
      "api": "API & Database",
      "web": "Web & UI"
    },
    "note": "Draft prototipe: setiap studi kasus menunggu konfirmasi Sheilla soal ruang lingkup, peran, tools, hasil, nama perusahaan, dan batas NDA sebelum diterbitkan.",
    "items": [
      {
        "id": "muf-qa",
        "cat": "manual",
        "catLabel": "Manual & Functional",
        "title": "Pengujian & Implementasi Sistem Pembiayaan Enterprise",
        "org": "PT Bumi Amartha Teknologi Mandiri · Client: Mandiri Utama Finance",
        "scope": "Menjalankan pengujian fungsional, regresi, dan verifikasi implementasi pada alur bisnis sistem enterprise untuk memastikan kesesuaian kebutuhan.",
        "impact": "Menangkap ketidaksesuaian logika dan skenario batas sejak dini sebelum rilis produksi sehingga kualitas rilis terjaga bagi pengguna bisnis.",
        "tools": [
          "Manual Testing",
          "Flowchart",
          "Dokumentasi Uji"
        ]
      },
      {
        "id": "muf-api",
        "cat": "api",
        "catLabel": "API & Database",
        "title": "Validasi Kontrak API & Integritas Basis Data",
        "org": "Enterprise System QA · Mandiri Utama Finance",
        "scope": "Memverifikasi payload dan respons API menggunakan Postman, disertai query PL/SQL dan PostgreSQL untuk mengaudit data transaksi tersimpan.",
        "impact": "Mencegah ketidaksinkronan data antara antarmuka frontend dan tabel database serta mempercepat developer mereproduksi temuan.",
        "tools": [
          "Postman",
          "PL/SQL",
          "PostgreSQL"
        ]
      },
      {
        "id": "latihid-ui",
        "cat": "web",
        "catLabel": "Web & UI",
        "title": "Penyesuaian UI/UX & Dokumentasi Portal Belajar",
        "org": "LatihID · Magang",
        "scope": "Mendokumentasikan infrastruktur website dan memperbarui antarmuka di platform Teachable sesuai rancangan UI/UX yang disetujui.",
        "impact": "Meningkatkan konsistensi tampilan bagi pengguna serta menyediakan dokumentasi teknis yang rapi bagi tim pengelola.",
        "tools": [
          "UI/UX Alignment",
          "Dokumentasi Web",
          "Manual Testing"
        ]
      },
      {
        "id": "duxeos-pwa",
        "cat": "web",
        "catLabel": "Web & UI",
        "title": "Verifikasi & Implementasi PWA Presensi RFID",
        "org": "Duxeos Software House · Magang",
        "scope": "Membangun dan memverifikasi aplikasi Progressive Web App (PWA) presensi berbasis RFID untuk karyawan Semesta Play.",
        "impact": "Meningkatkan efisiensi tim HRD dalam menghitung rekap kehadiran karyawan secara akurat.",
        "tools": [
          "Pengujian PWA",
          "Flowchart",
          "Verifikasi Web"
        ]
      }
    ]
  },
  "expertise": {
    "kicker": "Expertise",
    "title": "Yang benar-benar saya uji, dengan bahasa awam",
    "lead": "Empat area yang bersama-sama mencakup satu rilis dari ujung ke ujung, dari alur bisnis yang disentuh pengguna sampai data yang tersimpan di bawahnya.",
    "items": [
      {
        "title": "Manual & Functional Testing",
        "text": "Memvalidasi alur bisnis web dan sistem enterprise secara menyeluruh sebelum rilis.",
        "plain": "Bahasa awamnya: saya menyusuri alur seperti pengguna asli dan memastikan tiap langkah berperilaku sesuai janji."
      },
      {
        "title": "Verifikasi API & Basis Data",
        "text": "Menguji kontrak request dan response dengan Postman serta mengaudit data di PL/SQL dan PostgreSQL.",
        "plain": "Bahasa awamnya: saya memastikan layar, sistem di belakangnya, dan data tersimpan bercerita hal yang sama."
      },
      {
        "title": "Dokumentasi & Alur Uji",
        "text": "Memetakan alur lewat flowchart dan menyusun laporan hasil uji yang terstruktur dan mudah direproduksi.",
        "plain": "Bahasa awamnya: tiap temuan ditulis agar developer bisa mereproduksi dan memperbaikinya tanpa menebak."
      },
      {
        "title": "Kolaborasi Lintas Tim",
        "text": "Berkolaborasi aktif dengan developer, product, dan bisnis untuk menuntaskan temuan defek secara akurat.",
        "plain": "Bahasa awamnya: defek selesai lebih cepat saat semua pihak berbagi bukti yang sama dan jelas."
      }
    ]
  },
  "journey": {
    "kicker": "Journey",
    "title": "Dari kelas IPA sampai QA enterprise",
    "lead": "Pendidikan, mengajar, magang, dan empat tahun pengujian sistem enterprise, sesuai urutan terjadinya.",
    "items": [
      {
        "when": "2013 – 2016",
        "title": "Jurusan IPA",
        "org": "SMAN 1 Surakarta",
        "text": "Berpartisipasi dalam Lomba Karya Tulis Ilmiah tingkat SMA di Surakarta. Rasa penasaran tentang cara kerja sesuatu berawal di sini.",
        "badge": ""
      },
      {
        "when": "Agu 2017 – Mei 2021",
        "title": "Tutor Matematika & IPA",
        "org": "Tutor Privat · Surakarta",
        "text": "Membantu siswa SD, SMP, dan SMA memahami materi Matematika dan IPA secara jelas dan terstruktur.",
        "badge": ""
      },
      {
        "when": "2018 – 2022",
        "title": "S1 Teknik Informasi",
        "org": "Universitas Gadjah Mada · Yogyakarta",
        "text": "Asisten Dosen (Agu 2020 – Jun 2022), mentor orientasi mahasiswa baru (Agu – Okt 2020), serta tutor Fisika (2019) dan Matematika Teknik Elektro (2020).",
        "badge": "GPA 3.57"
      },
      {
        "when": "Jul – Sep 2020",
        "title": "Magang",
        "org": "Duxeos Software House · Surakarta",
        "text": "Membuat sistem presensi berbasis RFID untuk karyawan Semesta Play menggunakan Progressive Web App (PWA), meningkatkan efisiensi perhitungan absensi oleh HRD.",
        "badge": ""
      },
      {
        "when": "19 Jul – 19 Sep 2021",
        "title": "Magang",
        "org": "LatihID · Yogyakarta",
        "text": "Mendokumentasikan infrastruktur website LatihID dan menyesuaikan antarmuka website berdasarkan desain UI/UX menggunakan platform Teachable.",
        "badge": ""
      },
      {
        "when": "Nov 2022 – Sekarang",
        "title": "Pengujian & Implementasi Sistem Enterprise",
        "org": "PT Bumi Amartha Teknologi Mandiri · Client: Mandiri Utama Finance, Jakarta Selatan",
        "text": "Pengujian fungsional dan regresi pada implementasi alur sistem enterprise, verifikasi kontrak API menggunakan Postman, audit integritas data melalui PL/SQL dan PostgreSQL, serta dokumentasi hasil uji terstruktur bersama tim engineering dan bisnis sebelum rilis.",
        "badge": "now"
      }
    ]
  },
  "skills": {
    "kicker": "Skills",
    "title": "Perangkat yang fokus",
    "lead": "Pengujian manual, verifikasi API & SQL, dokumentasi alur uji, serta ketelitian dalam kolaborasi tim.",
    "note": "Draft prototipe: setiap skill akan diaudit bersama Sheilla (dipakai di pekerjaan, pernah dipakai, sedang dipelajari, atau tidak dicantumkan) sebelum diterbitkan. Tidak ada yang belum terkonfirmasi yang dicantumkan.",
    "groups": [
      {
        "title": "Inti QA & Proses",
        "items": [
          "Manual Testing",
          "Documenting Test Result",
          "Flowchart"
        ]
      },
      {
        "title": "API, Basis Data & Office",
        "items": [
          "Postman",
          "PL/SQL",
          "PostgreSQL",
          "Microsoft Office"
        ]
      },
      {
        "title": "Kolaborasi & Kekuatan",
        "items": [
          "Teamwork",
          "Detail Oriented",
          "Komunikasi Lintas Tim"
        ]
      }
    ]
  },
  "beyond": {
    "kicker": "Beyond Work",
    "title": "Mengajar adalah bagian dari cara saya berpikir",
    "lead": "Mentoring dan tutoring membentuk cara saya menjelaskan defek, mendokumentasikan temuan, dan membantu tim memahami kualitas.",
    "items": [
      {
        "when": "2020 – 2022",
        "title": "Asisten Dosen",
        "text": "Mengoordinasikan mahasiswa, memeriksa tugas, dan menginput nilai di Universitas Gadjah Mada."
      },
      {
        "when": "2017 – 2021",
        "title": "Tutor Privat",
        "text": "Tutor Matematika dan IPA untuk siswa SD sampai SMA di Surakarta."
      },
      {
        "when": "2019 – 2020",
        "title": "Tutor & Mentor Akademik",
        "text": "Tutor Fisika dan Matematika Teknik Elektro, serta mentor kelompok mahasiswa baru selama masa orientasi."
      }
    ]
  },
  "contact": {
    "title": "Sedang mencari Senior Quality Assurance Engineer?",
    "lead": "Terbuka untuk peluang Senior QA, jadwal wawancara, maupun diskusi kebutuhan tim QA Anda. Cara tercepat menghubungi saya lewat WhatsApp atau email.",
    "email": "Email Sheilla",
    "linkedin": "LinkedIn · segera hadir",
    "meta": "Tangerang Selatan, Indonesia · Terbuka untuk Kerja Remote & Hybrid · CV ATS tersedia bahasa Inggris dan Indonesia"
  },
  "footer": "Sheilla Anjani · Beyond the Test Case — Looking beyond bugs, focusing on better solutions.",
  "waPrefill": "Halo Sheilla, saya menemukan situs personal branding Anda (Beyond the Test Case) dan ingin berdiskusi mengenai peluang kerja QA.",
  "cv": {
    "title": "Pratinjau CV Ramah ATS",
    "sub": "1 halaman, tanpa foto, bahasa Indonesia. Unduhan menyimpan versi teks polos ramah ATS.",
    "download": "Unduh CV (.txt)",
    "close": "Tutup",
    "summary": "Ringkasan",
    "skills": "Keahlian & Tools",
    "experience": "Pengalaman Kerja",
    "education": "Pendidikan & Aktivitas Akademik"
  }
};
