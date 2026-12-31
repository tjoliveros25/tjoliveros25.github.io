/* ==========================================================================
   SITE CONTENT: edit this file to update the website.
   Everything on the page (and every terminal command) is built from here.
   Keep it public-safe: no phone number, no home address, nothing a
   research sponsor hasn't cleared for public release.
   ========================================================================== */

window.SITE = {
  name: "Tristan James Oliveros",
  handle: "tjoliveros25",
  title: "Cybersecurity student · ICS/SCADA team lead",
  tag: "// CYBERSECURITY · AFROTC",
  tagline: "I secure systems, lead small teams, and build tools that make security work easier to check.",
  location: "Fayetteville, NC",

  /* Shown in the status box. Edit any time. */
  status: {
    label: "Open to internships & research opportunities",
    currentOps: ["CompTIA Security+", "ICS/SCADA research paper"]
  },

  links: {
    github: "https://github.com/tjoliveros25",
    linkedin: "https://www.linkedin.com/in/tristan-james-oliveros/",
    credly: "https://www.credly.com/users/tristan-james-oliveros",   // verified badges (keep the profile set to public)
    /* Email is split so simple scrapers can't read it; the page joins it on click. */
    emailUser: "tristan.oliveros.dev",
    emailDomain: "gmail.com",
    /* Add a public copy of your resume (with NO phone number) at assets/resume.pdf
       and set this to "assets/resume.pdf". Leave empty to hide the button. */
    resume: ""
  },

  about: [
    "I'm a Cybersecurity & Computer Science student at Fayetteville State University and an Air Force ROTC cadet with Detachment 607. I lead the ICS/SCADA cybersecurity project team in the university's Intelligence Systems Laboratory and am a VICEROY Scholar in the Griffiss Institute's ROTC cohort.",
    "I like work where security meets operations: hardening real systems, building tools that make compliance and evidence easy to check, and leading teams through competitions and research."
  ],

  facts: [
    { k: "School", v: "Fayetteville State · Class of 2029" },
    { k: "Degree", v: "B.S. Cybersecurity & Computer Science" },
    { k: "GPA", v: "4.0 · Chancellor's List" },
    { k: "ROTC", v: "AFROTC Detachment 607" }
  ],

  experience: [
    {
      when: "Jun – Aug 2026",
      role: "Office of Information & Technology Intern",
      org: "U.S. Department of Veterans Affairs · Fayetteville VA Medical Center",
      points: [
        "Delivered enterprise IT support over a 9-week internship, earning a 1-week extension.",
        "Configured, imaged, and deployed 40 Windows desktops and laptops in 6 weeks to VA security and operational requirements.",
        "Supported an asset inventory of 8,700+ devices across 16 VA locations, verifying hands-on at 3 facilities.",
        "Restored about 100 of 600 mobile devices during a facility-wide migration."
      ],
      tags: ["Windows", "Endpoint imaging", "Asset management"],
      post: ""   // optional: paste the URL of your LinkedIn post about this internship
    },
    {
      when: "Feb 2026 – Present",
      role: "ICS/SCADA Cybersecurity Project Team Leader",
      org: "Intelligence Systems Laboratory · Fayetteville State University",
      points: [
        "Lead the ICS/SCADA project team and a research paper on evidence-grounded LLM reconstruction of penetration-testing reports.",
        "Contribute to synthetic-data and evaluation work for sponsored AI research (see Research).",
        "Led a 4-member team across forensics, OSINT, ICS/SCADA, and system-security challenges, placing 14th of 31 teams."
      ],
      tags: ["ICS/SCADA", "Research", "Team leadership"]
    },
    {
      when: "Jan 2026 – Present",
      role: "VICEROY Scholar (ROTC Cohort)",
      org: "Griffiss Institute · VICEROY Scholars Program",
      points: [
        "Collaborate with DoW mentors, faculty, and ROTC cadets on cybersecurity and national-security projects.",
        "Compete in cyber competitions applying system security, risk assessment, and threat analysis."
      ],
      tags: ["National security", "Competitions"]
    }
  ],

  /* Resume-level descriptions only. Confirm with your lab PI before adding more detail. */
  research: [
    {
      title: "Evidence-grounded LLM pentest-report reconstruction",
      org: "Intelligence Systems Lab · paper in progress",
      text: "Analyzing raw cyber-operation traces across 9 participants and 19 submissions to assess factual accuracy, completeness, procedural fidelity, and unsupported inference in AI-written penetration-test reports.",
      tags: ["LLMs", "Pentesting", "Evaluation"],
      post: ""
    },
    {
      title: "Edge-VLM spatial-reasoning evaluation framework",
      org: "With the National Security Agency",
      text: "Designed a 12-scenario evaluation framework benchmarking edge vision-language-model spatial reasoning to guide deployment on constrained hardware. Presented the work at a poster session and discussed it with NSA members and other collaborators.",
      tags: ["Edge AI", "Evaluation", "Poster presentation"],
      post: ""
    },
    {
      title: "Agentic synthetic-data optimization for naval imagery",
      org: "With the Naval Research Institute",
      text: "Generated task-specific synthetic damage imagery for an agentic data-optimization pipeline that reduced the sim-to-real feature gap by 38.8%, and curated a ~50-image real-world dataset for feature-space analysis.",
      tags: ["Synthetic data", "Sim-to-real", "Computer vision"],
      post: ""
    },
    {
      title: "Damage-signature classification framework",
      org: "With the Department of War",
      text: "Generated task-specific synthetic damage imagery after analyzing 64 real images across 3 damage classes to find dataset imbalances, edge cases, and what new data was needed.",
      tags: ["Synthetic data", "Dataset analysis"],
      post: ""
    }
  ],

  projects: [
    {
      name: "CMMC Preflight",
      when: "Nov 2026 · Hackathon",
      award: "1st place · NPower + MetLife Hackathon",
      text: "A free, browser-only checker that tests a small defense supplier's Terraform plan against 10 NIST SP 800-171 settings and returns a plain-English fix for each finding. Nothing leaves the browser.",
      tags: ["JavaScript", "Terraform", "NIST 800-171", "AWS"],
      code: "https://github.com/tjoliveros25/cmmc-preflight",
      demo: "https://cmmc-preflight.vercel.app"
    },
    {
      name: "HTB Research Helper",
      when: "2026 · Research tooling",
      text: "A standard-library Python utility that collects, organizes, and validates evidence (terminal logs, Nmap output, notes, screenshots) for a study on AI-generated penetration-test reports.",
      tags: ["Python", "Nmap", "Linux"],
      code: "https://github.com/tjoliveros25/htb-research-helper",
      // Related repos by teammates: shown as a credit line plus a button
      related: [
        { label: "v2 by @JxDog72", url: "https://github.com/JxDog72/htb-helper-v2",
          note: "Continued by research teammate @JxDog72 as htb-helper-v2, an HTB lab field notebook for markdown notes, session logs, and recon capture." }
      ]
    },
    {
      name: "AFOQT Study Library",
      when: "Dec 2026 · Community",
      text: "An open, cadet-built index of official and free resources for the AFOQT and TBAS, with an integrity policy, study tracker, and automated link checking.",
      tags: ["Docs", "GitHub Actions", "Open source"],
      code: "https://github.com/tjoliveros25/afoqt-study-library"
    },
    {
      name: "Seatsmith",
      when: "Dec 2026 · Event planning",
      text: "A free seating planner for formal events, built around a military Dining Out. Draw the room to its real size, set the tables, seat every guest, then run the door on the night. Guest lists stay in the browser.",
      tags: ["HTML", "JavaScript", "Supabase"],
      code: "https://github.com/tjoliveros25/seatsmith",
      demo: "https://seatsmith-lemon.vercel.app/"
    },
    {
      name: "Warrior Knowledge Flight Plan",
      when: "Dec 2026 · AFROTC Det 607",
      text: "A six-week study site for the Warrior Knowledge every AFROTC cadet must know, with adaptive flashcards, official-insignia picture questions, a history timeline, a searchable study guide and a practice test. Progress stays on the cadet's device.",
      tags: ["HTML", "CSS", "JavaScript"],
      code: "https://github.com/tjoliveros25/det607-warrior-knowledge",
      demo: "https://det607-warrior-knowledge.vercel.app/"
    }
  ],

  // Cyber competitions. "result" shows as the big scoreboard number.
  // Optional per item: "link" + "linkLabel" (e.g. a verify page), "post" (a LinkedIn post URL).
  competitions: [
    {
      name: "NPower + MetLife Hackathon",
      org: "Project: CMMC Preflight",
      when: "Nov 2026",
      role: "Builder",
      result: "1st place",
      resultNote: "winning project",
      text: "Won first place with CMMC Preflight, a browser-only checker that tests a small defense supplier's Terraform plan against NIST SP 800-171 settings and explains each fix in plain English. Built and deployed during the event.",
      tags: ["JavaScript", "Terraform", "NIST 800-171"],
      link: "https://cmmc-preflight.vercel.app",
      linkLabel: "Live demo",
      post: ""
    },
    {
      name: "National Cyber League · Fall 2026 Team Game",
      org: "Cyber Skyline",
      when: "Fall 2026",
      role: "Team member · 7-person team",
      result: "170 / 3041",
      resultNote: "top 6% of teams",
      text: "Scored 620 points at 90.2% accuracy, the highest accuracy on the team. For most of the game, the team scored above the average of the top 25% of teams.",
      tags: ["CTF", "Team game", "90.2% accuracy"],
      link: "https://cyberskyline.com/verify/NF4QBHMNUFAN",
      linkLabel: "Verify",
      post: ""
    },
    {
      name: "Minuteman Cyber Cup 2026",
      org: "NC National Guard CTF · Hack The Box",
      when: "Apr 2026",
      role: "Team lead · Team \"Cyber Broncos\"",
      result: "14th / 31",
      resultNote: "54 / 71 flags",
      text: "Led a four-person team through forensics, OSINT, ICS/SCADA, and system-security challenges, capturing 54 of 71 flags and placing 14th of 31 teams with limited preparation time.",
      tags: ["Forensics", "OSINT", "ICS/SCADA", "System security"],
      post: ""
    },
    {
      name: "CyberPatriot",
      org: "AFJROTC NC-032",
      when: "2024 – 2025",
      role: "CyberPatriot Commander",
      result: "#1 in NC",
      resultNote: "AFJROTC teams",
      text: "Directed North Carolina's top-ranked AFJROTC CyberPatriot team: securing Windows and Linux systems, configuring Windows Server (Active Directory, Group Policy), and designing and troubleshooting networks in Cisco Packet Tracer.",
      tags: ["Windows", "Linux", "Active Directory", "Packet Tracer"],
      post: ""
    }
  ],

  // VICEROY National Cyber Competition series (shown as a timeline). Add chapters as you compete.
  viceroy: {
    title: "VICEROY National Cyber Competition",
    team: "Team Det 607 · Griffiss Institute VICEROY program",
    text: "Multi-day, mission-style cyber competitions for ROTC cadets in the VICEROY program, competing as AFROTC Detachment 607.",
    // milestone: true marks a non-competition entry (not counted in the total).
    chapters: [
      { when: "Jan 22, 2026", name: "Selected as an official VICEROY ROTC Scholar", result: "Scholar", milestone: true },
      { when: "Jan 27–29, 2026", name: "Chapter 2: Sentinel's Watch", result: "Completed" },
      { when: "Mar 3–5, 2026", name: "Chapter 3: Iron Vanguard", result: "Completed" },
      { when: "Nov 4–6, 2026", name: "Operation Phantom Grid, Part 1: Shadow Watch", result: "Completed" },
      { when: "Dec 9–11, 2026", name: "Operation Phantom Grid, Challenge 2: Ghost Lock", result: "10th place", detail: "Finished in 01:41:48" }
    ],
    post: ""
  },

  leadership: [
    { when: "Aug 2025 – Present", role: "Cadet · Logistics Coordinator · GMC Advisor · Public Affairs Officer", org: "Air Force ROTC, Detachment 607", text: "Support leadership of a 14-cadet flight as Flight Commander/Deputy; manage uniform and equipment accountability." },
    { when: "Mar 2026 – Present", role: "Cadet Training Officer", org: "Arnold Air Society · Maj. Robert H. Lawrence Squadron", text: "Leadership development, service initiatives, and detachment support in AFROTC's national honor society." },
    { when: "May 2024 – Jun 2025", role: "Vice Group Commander · CyberPatriot Commander", org: "AFJROTC NC-032", text: "Led 120+ cadets to a 95.5/100 inspection rating and directed North Carolina's #1-ranked AFJROTC CyberPatriot team." }
  ],

  skills: [
    { group: "Technical", items: ["Python", "C++", "Ubuntu Linux", "Windows", "Windows Server 2019"] },
    { group: "Networking", items: ["IP addressing & subnetting", "VLANs", "Routing", "Cisco Packet Tracer"] },
    { group: "Cybersecurity", items: ["System hardening", "Privilege escalation", "Hack The Box", "Active Directory & Group Policy"] },
    { group: "Professional", items: ["Technical documentation", "Research", "Team leadership"] }
  ],

  // state: "done" or "progress". credly: true adds a small "Credly" tag (badge is verifiable on your Credly profile).
  certs: [
    { name: "CompTIA Tech+", issuer: "CompTIA", state: "done", when: "Nov 2026", credly: true },
    { name: "AI Literacy", issuer: "IBM SkillsBuild", state: "done", when: "Nov 2026", credly: true },
    { name: "Getting Started with Generative AI", issuer: "IBM SkillsBuild", state: "done", when: "Nov 2026", credly: true },
    { name: "Agile Explorer", issuer: "IBM SkillsBuild", state: "done", when: "Nov 2026", credly: true },
    { name: "Google IT Support Professional Certificate", issuer: "Google", state: "done", when: "Oct 2026" },
    { name: "Microsoft Office Specialist: Word Expert (Office 2019)", issuer: "Microsoft", state: "done", when: "Dec 2021", credly: true },
    { name: "Microsoft Office Specialist: Word Associate (Office 2019)", issuer: "Microsoft", state: "done", when: "Nov 2021", credly: true },
    { name: "Microsoft Office Specialist: PowerPoint Associate (Office 2019)", issuer: "Microsoft", state: "done", when: "Oct 2021", credly: true },
    { name: "CompTIA A+", issuer: "CompTIA", state: "progress", when: "Expected Dec 2026" },
    { name: "NPower Program", issuer: "NPower", state: "progress", when: "Expected Dec 2026" },
    { name: "CompTIA Security+", issuer: "CompTIA", state: "progress", when: "In progress" }
  ],

  honors: [
    "1st place · NPower + MetLife Hackathon (2026)",
    "AFCEA NC Student Scholarship · 1 of 29 recipients (2026)",
    "VICEROY Scholar · DoW Cybersecurity Program (2026)",
    "AFROTC \"You Can Fly\" Flight Training Scholarship (2025)",
    "American Legion Scholastic Award (2025)",
    "Daedalians Association Award (2024)",
    "National Honor Society · Kitty Hawk Air Society · Arnold Air Society"
  ],

  events: [
    "Laboratory of Analytical Sciences Research Symposium · Poster presenter (Dec 2026)",
    "ICS/SCADA Cyber Security Symposium (Jun 2026)",
    "AFCEA NC Innovation Summit (Feb 2026)"
  ]
};
