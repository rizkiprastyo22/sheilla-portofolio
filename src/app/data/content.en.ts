import type { PortfolioContent } from './portfolio-content.model';
// TODO(Sheilla): placeholder persis prototipe, belum data final client.
export const CONTENT_EN: PortfolioContent = {
  "brandSub": "Senior Quality Assurance",
  "nav": [
    [
      "whosme",
      "Who's Me"
    ],
    [
      "how",
      "How I Work"
    ],
    [
      "cases",
      "Case Studies"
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
      "Contact"
    ]
  ],
  "hero": {
    "status": "Open to Opportunities · Remote-Friendly",
    "hi": "Hi, I'm",
    "desc": "Senior Quality Assurance safeguarding release reliability across enterprise systems, with 4 years of experience in enterprise system testing, API and database verification, and web development.",
    "ctaCases": "View Case Studies",
    "ctaCv": "Download ATS CV",
    "location": "South Tangerang, Indonesia"
  },
  "photo": {
    "title": "Photo coming soon",
    "sub": "Awaiting Sheilla's final formal-casual photo. No stock photo is used here."
  },
  "facts": [
    [
      "Role",
      "Senior Quality Assurance"
    ],
    [
      "Experience",
      "4 Years (Nov 2022 – Present)"
    ],
    [
      "Education",
      "B.Eng. IT, UGM · GPA 3.57"
    ],
    [
      "Working style",
      "Collaborative & Detail-Oriented"
    ]
  ],
  "who": {
    "kicker": "Who's Me",
    "title": "Quality is a team habit, not a final checkpoint",
    "main": "I'm <strong>Sheilla Anjani</strong>, a Bachelor of Information Engineering from <strong>Universitas Gadjah Mada</strong> with 4 years of Senior QA experience in enterprise system testing, API &amp; database verification, and web development. I'm passionate about Quality Assurance, learning new things, and collaborating effectively in teams — because the best releases happen when quality is discussed early, not inspected at the end.",
    "chips": [
      "Enterprise system testing",
      "API & database verification",
      "Web development background",
      "Mentoring & teaching",
      "Detail-oriented",
      "Team collaborator"
    ],
    "values": [
      [
        "Curious first",
        "I ask sharp questions early, so unclear requirements surface before they become defects."
      ],
      [
        "Clear, not jargon-heavy",
        "Test steps and defect reports that engineers and non-technical stakeholders can act on immediately."
      ],
      [
        "Better solutions",
        "Looking beyond the bug itself to the flow, data, and decision behind it."
      ]
    ]
  },
  "how": {
    "kicker": "How I Work",
    "title": "Three principles behind every release",
    "lead": "Structured verification habits that surface defects early and keep delivery predictable.",
    "steps": [
      [
        "01",
        "Clarity Over Jargon",
        "Write test steps and defect reports that both engineers and non-technical stakeholders can act on immediately.",
        "In plain words: anyone reading my report knows what happened, where, and what to fix."
      ],
      [
        "02",
        "Verify the Full Path",
        "Validate not only the UI screen, but also the API contract and underlying database state.",
        "In plain words: what you see on screen must match what the system actually stored."
      ],
      [
        "03",
        "Curious & Collaborative",
        "Ask sharp questions early, learn new tools continuously, and partner smoothly across teams.",
        "In plain words: quality improves fastest when QA, developers, product, and business talk early."
      ]
    ]
  },
  "cases": {
    "kicker": "Case Studies",
    "title": "Proof, not promises",
    "lead": "Selected enterprise QA, API validation, and web engineering work. Switch each card between what was tested and the outcome.",
    "tabScope": "What Was Tested",
    "tabImpact": "Outcome & Impact",
    "filters": {
      "all": "All",
      "manual": "Manual & Functional",
      "api": "API & Database",
      "web": "Web & UI"
    },
    "note": "Prototype draft: each case study is pending Sheilla's confirmation of scope, role, tools, outcome, company naming, and NDA limits before publication.",
    "items": [
      {
        "id": "muf-qa",
        "cat": "manual",
        "catLabel": "Manual & Functional",
        "title": "Enterprise Financing System Testing & Implementation",
        "org": "PT Bumi Amartha Teknologi Mandiri · Client: Mandiri Utama Finance",
        "scope": "Executed functional, regression, and implementation verification across core enterprise business flows to confirm requirement compliance.",
        "impact": "Intercepted edge-case logic and flow discrepancies prior to production rollout, safeguarding release quality for business users.",
        "tools": [
          "Manual Testing",
          "Flowchart",
          "Test Documentation"
        ]
      },
      {
        "id": "muf-api",
        "cat": "api",
        "catLabel": "API & Database",
        "title": "API Contract & Database Integrity Verification",
        "org": "Enterprise System QA · Mandiri Utama Finance",
        "scope": "Verified API payloads and response statuses using Postman, paired with PL/SQL and PostgreSQL queries to audit stored transaction records.",
        "impact": "Prevented data mismatches between frontend interfaces and backend tables while giving engineers clear reproduction evidence.",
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
        "title": "Learning Portal UI/UX Alignment & Infrastructure Docs",
        "org": "LatihID · Internship",
        "scope": "Documented web infrastructure and updated page interfaces on the Teachable platform to match approved UI/UX designs.",
        "impact": "Improved visual consistency for learners and delivered clear technical documentation for ongoing maintenance.",
        "tools": [
          "UI/UX Alignment",
          "Web Docs",
          "Manual Testing"
        ]
      },
      {
        "id": "duxeos-pwa",
        "cat": "web",
        "catLabel": "Web & UI",
        "title": "RFID Attendance PWA Verification & Rollout",
        "org": "Duxeos Software House · Internship",
        "scope": "Built and verified an RFID-based employee attendance Progressive Web App (PWA) for Semesta Play staff check-ins.",
        "impact": "Improved HRD efficiency in calculating employee attendance and reduced manual reconciliation errors.",
        "tools": [
          "PWA Testing",
          "Flowchart",
          "Web Verification"
        ]
      }
    ]
  },
  "exp": {
    "kicker": "Expertise",
    "title": "What I actually test, in plain language",
    "lead": "Four areas that together cover a release end to end, from the business flow a user touches to the data stored underneath.",
    "items": [
      [
        "Manual & Functional Testing",
        "Validating business requirements end-to-end across web and enterprise flows before release.",
        "Plainly: I walk the flow like a real user and check every step behaves as promised."
      ],
      [
        "API & Database Verification",
        "Checking request and response contracts with Postman and auditing data integrity in PL/SQL and PostgreSQL.",
        "Plainly: I confirm the screen, the system behind it, and the stored data all tell the same story."
      ],
      [
        "Test Flow & Documentation",
        "Mapping user flows with flowcharts and writing structured, reproducible test results.",
        "Plainly: every finding is written so a developer can reproduce and fix it without guessing."
      ],
      [
        "Cross-Team Collaboration",
        "Partnering with developers, product, and business teams to resolve defects thoroughly.",
        "Plainly: defects get resolved faster when everyone shares the same clear evidence."
      ]
    ]
  },
  "journey": {
    "kicker": "Journey",
    "title": "From science class to enterprise QA",
    "lead": "Education, teaching, internships, and four years of enterprise system testing, in the order they happened.",
    "items": [
      [
        "2013 – 2016",
        "Science Major",
        "SMAN 1 Surakarta",
        "Participated in a Scientific Paper Competition for high school students in Surakarta. The curiosity about how things work started here."
      ],
      [
        "Aug 2017 – May 2021",
        "Tutor of Mathematics and Science",
        "Private Tutor · Surakarta",
        "Helped elementary, junior high, and high school students understand Mathematics and Science subjects clearly and in a structured way."
      ],
      [
        "2018 – 2022",
        "Bachelor of Information Engineering",
        "Universitas Gadjah Mada · Yogyakarta",
        "Assistant Lecturer (Aug 2020 – Jun 2022), orientation mentor (Aug – Oct 2020), and tutor for Physics (2019) and Engineering Mathematics (2020).",
        "GPA 3.57"
      ],
      [
        "Jul – Sep 2020",
        "Internship",
        "Duxeos Software House · Surakarta",
        "Created an RFID-based attendance system for Semesta Play employees using a Progressive Web App, improving HRD efficiency in calculating attendance."
      ],
      [
        "19 Jul – 19 Sep 2021",
        "Internship",
        "LatihID · Yogyakarta",
        "Documented the LatihID website infrastructure and changed the website interface based on UI/UX design using the Teachable platform."
      ],
      [
        "Nov 2022 – Present",
        "Enterprise System Testing & Implementation",
        "PT Bumi Amartha Teknologi Mandiri · Client: Mandiri Utama Finance, South Jakarta",
        "Functional and regression testing across enterprise implementation workflows, API contract verification with Postman, transaction integrity audits via PL/SQL and PostgreSQL, and structured test documentation with engineering and business teams before release.",
        "now"
      ]
    ]
  },
  "skills": {
    "kicker": "Skills",
    "title": "A focused toolkit",
    "lead": "Core manual testing, API and SQL verification, flow documentation, and cross-team collaboration strengths.",
    "groups": [
      [
        "QA Core & Process",
        [
          "Manual Testing",
          "Documenting Test Result",
          "Flowchart"
        ]
      ],
      [
        "API, Database & Office",
        [
          "Postman",
          "PL/SQL",
          "PostgreSQL",
          "Microsoft Office"
        ]
      ],
      [
        "Collaboration & Strengths",
        [
          "Teamwork",
          "Detail Oriented",
          "Cross-Team Communication"
        ]
      ]
    ],
    "note": "Prototype draft: every skill will be audited with Sheilla (used at work, used before, learning, or omitted) before publication. Nothing unconfirmed is listed."
  },
  "beyond": {
    "kicker": "Beyond Work",
    "title": "Teaching is part of how I think",
    "lead": "Mentoring and tutoring shaped the way I explain defects, document findings, and help teams understand quality.",
    "items": [
      [
        "2020 – 2022",
        "Assistant Lecturer",
        "Coordinating students, proofreading assignments, and inputting grades at Universitas Gadjah Mada."
      ],
      [
        "2017 – 2021",
        "Private Tutor",
        "Mathematics and Science tutoring for elementary to high school students in Surakarta."
      ],
      [
        "2019 – 2020",
        "Academic Tutor & Mentor",
        "Physics and Engineering Mathematics tutoring, plus mentoring a group of new students during orientation."
      ]
    ]
  },
  "contact": {
    "title": "Looking for a Senior Quality Assurance Engineer?",
    "lead": "Open to Senior QA opportunities, technical interviews, and product quality discussions. The fastest way to reach me is WhatsApp or email.",
    "email": "Email Sheilla",
    "linkedin": "LinkedIn · coming soon",
    "meta": "South Tangerang, Indonesia · Open to Remote & Hybrid Roles · CV ATS available in English and Indonesian"
  },
  "footer": "Sheilla Anjani · Beyond the Test Case — Looking beyond bugs, focusing on better solutions.",
  "waPrefill": "Hi Sheilla, I found your personal branding site (Beyond the Test Case) and would like to discuss a QA opportunity.",
  "cv": {
    "title": "ATS-Friendly CV Preview",
    "sub": "1 page, no photo, English. Download saves a plain-text ATS version.",
    "download": "Download CV (.txt)",
    "close": "Close",
    "summary": "Summary",
    "skills": "Skills & Tools",
    "experience": "Work Experience",
    "education": "Education & Academic Mentoring"
  }
};
