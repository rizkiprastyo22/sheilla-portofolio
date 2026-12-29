import type { PortfolioContent } from './portfolio-content.model';
// TODO(Sheilla): placeholder persis prototipe, belum data final client.
export const CONTENT_ID: PortfolioContent = {
  "brandSub": "Senior Quality Assurance",
  "nav": [
    [
      "whosme",
      "Who's Me"
    ],
    [
      "how",
      "Cara Saya Bekerja"
    ],
    [
      "cases",
      "Studi Kasus"
    ],
    [
      "expertise",
      "Expertise"
    ],
    [
      "journey",
      "Journey"
    ],
    [
      "skills",
      "Skills"
    ],
    [
      "beyond",
      "Beyond Work"
    ],
    [
      "contact",
      "Kontak"
    ]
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
    [
      "Peran",
      "Senior Quality Assurance"
    ],
    [
      "Pengalaman",
      "4 Tahun (Nov 2022 – Sekarang)"
    ],
    [
      "Pendidikan",
      "S1 Teknik Informasi UGM · GPA 3.57"
    ],
    [
      "Gaya kerja",
      "Kolaboratif & Detail-Oriented"
    ]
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
      [
        "Penasaran lebih dulu",
        "Saya menggali pertanyaan tajam sejak awal, agar kebutuhan yang belum jelas muncul sebelum menjadi defek."
      ],
      [
        "Jelas, bebas jargon",
        "Langkah uji dan laporan defek yang langsung bisa ditindaklanjuti developer maupun tim non-teknis."
      ],
      [
        "Solusi yang lebih baik",
        "Melihat melampaui bug itu sendiri, ke alur, data, dan keputusan di baliknya."
      ]
    ]
  },
  "how": {
    "kicker": "Cara Saya Bekerja",
    "title": "Tiga prinsip di balik setiap rilis",
    "lead": "Pendekatan terstruktur untuk menemukan cacat sistem sejak dini dan menjaga ketepatan jadwal rilis.",
    "steps": [
      [
        "01",
        "Jelas & Bebas Ambiguitas",
        "Menyusun langkah uji dan laporan defek yang langsung dapat ditindaklanjuti oleh developer maupun tim non-teknis.",
        "Bahasa awamnya: siapa pun yang membaca laporan saya tahu apa yang terjadi, di mana, dan apa yang harus diperbaiki."
      ],
      [
        "02",
        "Verifikasi Menyeluruh",
        "Memastikan ketepatan mulai dari tampilan antarmuka, kontrak API, hingga kondisi data di database.",
        "Bahasa awamnya: yang terlihat di layar harus sama dengan yang benar-benar tersimpan di sistem."
      ],
      [
        "03",
        "Adaptif & Kolaboratif",
        "Proaktif menggali kebutuhan sejak awal, terus mempelajari hal baru, dan solid bekerja sama dalam tim.",
        "Bahasa awamnya: kualitas naik paling cepat saat QA, developer, product, dan bisnis bicara sejak awal."
      ]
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
  "exp": {
    "kicker": "Expertise",
    "title": "Yang benar-benar saya uji, dengan bahasa awam",
    "lead": "Empat area yang bersama-sama mencakup satu rilis dari ujung ke ujung, dari alur bisnis yang disentuh pengguna sampai data yang tersimpan di bawahnya.",
    "items": [
      [
        "Manual & Functional Testing",
        "Memvalidasi alur bisnis web dan sistem enterprise secara menyeluruh sebelum rilis.",
        "Bahasa awamnya: saya menyusuri alur seperti pengguna asli dan memastikan tiap langkah berperilaku sesuai janji."
      ],
      [
        "Verifikasi API & Basis Data",
        "Menguji kontrak request dan response dengan Postman serta mengaudit data di PL/SQL dan PostgreSQL.",
        "Bahasa awamnya: saya memastikan layar, sistem di belakangnya, dan data tersimpan bercerita hal yang sama."
      ],
      [
        "Dokumentasi & Alur Uji",
        "Memetakan alur lewat flowchart dan menyusun laporan hasil uji yang terstruktur dan mudah direproduksi.",
        "Bahasa awamnya: tiap temuan ditulis agar developer bisa mereproduksi dan memperbaikinya tanpa menebak."
      ],
      [
        "Kolaborasi Lintas Tim",
        "Berkolaborasi aktif dengan developer, product, dan bisnis untuk menuntaskan temuan defek secara akurat.",
        "Bahasa awamnya: defek selesai lebih cepat saat semua pihak berbagi bukti yang sama dan jelas."
      ]
    ]
  },
  "journey": {
    "kicker": "Journey",
    "title": "Dari kelas IPA sampai QA enterprise",
    "lead": "Pendidikan, mengajar, magang, dan empat tahun pengujian sistem enterprise, sesuai urutan terjadinya.",
    "items": [
      [
        "2013 – 2016",
        "Jurusan IPA",
        "SMAN 1 Surakarta",
        "Berpartisipasi dalam Lomba Karya Tulis Ilmiah tingkat SMA di Surakarta. Rasa penasaran tentang cara kerja sesuatu berawal di sini."
      ],
      [
        "Agu 2017 – Mei 2021",
        "Tutor Matematika & IPA",
        "Tutor Privat · Surakarta",
        "Membantu siswa SD, SMP, dan SMA memahami materi Matematika dan IPA secara jelas dan terstruktur."
      ],
      [
        "2018 – 2022",
        "S1 Teknik Informasi",
        "Universitas Gadjah Mada · Yogyakarta",
        "Asisten Dosen (Agu 2020 – Jun 2022), mentor orientasi mahasiswa baru (Agu – Okt 2020), serta tutor Fisika (2019) dan Matematika Teknik Elektro (2020).",
        "GPA 3.57"
      ],
      [
        "Jul – Sep 2020",
        "Magang",
        "Duxeos Software House · Surakarta",
        "Membuat sistem presensi berbasis RFID untuk karyawan Semesta Play menggunakan Progressive Web App (PWA), meningkatkan efisiensi perhitungan absensi oleh HRD."
      ],
      [
        "19 Jul – 19 Sep 2021",
        "Magang",
        "LatihID · Yogyakarta",
        "Mendokumentasikan infrastruktur website LatihID dan menyesuaikan antarmuka website berdasarkan desain UI/UX menggunakan platform Teachable."
      ],
      [
        "Nov 2022 – Sekarang",
        "Pengujian & Implementasi Sistem Enterprise",
        "PT Bumi Amartha Teknologi Mandiri · Client: Mandiri Utama Finance, Jakarta Selatan",
        "Pengujian fungsional dan regresi pada implementasi alur sistem enterprise, verifikasi kontrak API menggunakan Postman, audit integritas data melalui PL/SQL dan PostgreSQL, serta dokumentasi hasil uji terstruktur bersama tim engineering dan bisnis sebelum rilis.",
        "now"
      ]
    ]
  },
  "skills": {
    "kicker": "Skills",
    "title": "Perangkat yang fokus",
    "lead": "Pengujian manual, verifikasi API & SQL, dokumentasi alur uji, serta ketelitian dalam kolaborasi tim.",
    "groups": [
      [
        "Inti QA & Proses",
        [
          "Manual Testing",
          "Documenting Test Result",
          "Flowchart"
        ]
      ],
      [
        "API, Basis Data & Office",
        [
          "Postman",
          "PL/SQL",
          "PostgreSQL",
          "Microsoft Office"
        ]
      ],
      [
        "Kolaborasi & Kekuatan",
        [
          "Teamwork",
          "Detail Oriented",
          "Komunikasi Lintas Tim"
        ]
      ]
    ],
    "note": "Draft prototipe: setiap skill akan diaudit bersama Sheilla (dipakai di pekerjaan, pernah dipakai, sedang dipelajari, atau tidak dicantumkan) sebelum diterbitkan. Tidak ada yang belum terkonfirmasi yang dicantumkan."
  },
  "beyond": {
    "kicker": "Beyond Work",
    "title": "Mengajar adalah bagian dari cara saya berpikir",
    "lead": "Mentoring dan tutoring membentuk cara saya menjelaskan defek, mendokumentasikan temuan, dan membantu tim memahami kualitas.",
    "items": [
      [
        "2020 – 2022",
        "Asisten Dosen",
        "Mengoordinasikan mahasiswa, memeriksa tugas, dan menginput nilai di Universitas Gadjah Mada."
      ],
      [
        "2017 – 2021",
        "Tutor Privat",
        "Tutor Matematika dan IPA untuk siswa SD sampai SMA di Surakarta."
      ],
      [
        "2019 – 2020",
        "Tutor & Mentor Akademik",
        "Tutor Fisika dan Matematika Teknik Elektro, serta mentor kelompok mahasiswa baru selama masa orientasi."
      ]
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
