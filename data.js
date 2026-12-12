// ============================================================
//  PORTFOLIO CONTENT — edit this file to change what the site shows.
//  Everything on the page is rendered from this one object.
//  Plain text only (no HTML); the site escapes it for you.
// ============================================================
window.PORTFOLIO = {
  name: "Reise Young",
  title: "Software engineer intern",
  tagline: "Full-stack developer who likes turning messy real-world data into tools people can trust: election software, accessibility maps and route planners.",
  // Optional: path to a photo or avatar image (e.g. "me.png"). Leave "" to show initials.
  avatar: "",

  // The "character card" in the hero. Fun labels, real facts.
  profile: {
    path: "Full-stack",
    school: "University of California, Irvine",
    degree: "B.S. Computer Science",
    graduation: "June 2028",
    gpa: "3.61",
    coursework: ["Data Structures & Algorithms", "ML / Data Mining", "Operating Systems"],
    status: "Open to 2027 internships" // edit or set to "" to hide
  },

  contact: {
    email: "reiseyoung@gmail.com",
    github: "https://github.com/Ryoung04",
    linkedin: "https://linkedin.com/in/reise-young",
    resume: "resume.pdf" // hidden automatically if the file isn't found
  },

  // Projects become collectible cards. rarity: 5 or 4 (or 3).
  // "role" is the card's class label. links: devpost / repo / demo URLs; empty ones are hidden.
  projects: [
    {
      id: "beaconsd",
      name: "BeaconSD",
      role: "Cartographer",
      rarity: 5,
      badge: "2nd Place, SanD Hackathon",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "PostGIS", "Neon"],
      summary: "An accessibility map that warns wheelchair users about sidewalk barriers before they head out.",
      details: [
        "Built the data pipeline and backend, merging 3 San Diego public datasets into 670+ geolocated warnings, each linked to its original city record.",
        "Designed a REST API on Neon PostgreSQL with PostGIS spatial indexes that serves paginated map-area queries and flags barriers within 30 m of a planned route.",
        "Made data refreshes safe: each import runs on a temporary database branch and only replaces production after passing validation, with stale records marked and every run logged."
      ],
      links: { devpost: "https://devpost.com/software/beacon-sd", repo: "", demo: "" }
    },
    {
      id: "ballot",
      name: "Election Ballot Builder",
      role: "Architect",
      rarity: 4,
      badge: "",
      stack: ["React", "TypeScript", "Zustand"],
      summary: "A ballot editor with drag-and-drop ordering, party tickets and multilingual ballots.",
      details: [
        "Broke a monolithic ballot form into reusable ballot, question and candidate components, making new features faster to build.",
        "Wrote custom drag-and-drop with live position tracking and a floating preview, so reordering questions and candidates feels smooth and precise.",
        "Added party-ticket voting and multi-language support, opening the builder up to partisan slate elections and multilingual organizations."
      ],
      links: { devpost: "", repo: "", demo: "" }
    },
    {
      id: "collegetour",
      name: "College Tour Software",
      role: "Navigator",
      rarity: 4,
      badge: "",
      stack: ["C++", "Qt", "SQLite"],
      summary: "A desktop trip planner that finds the shortest route across 100+ college campuses.",
      details: [
        "Used graph algorithms on CSV distance data to compute the shortest tour across 100+ colleges.",
        "Built a Qt interface backed by SQLite for custom itineraries, including a souvenir cart that updates trip totals in real time."
      ],
      links: { devpost: "", repo: "", demo: "" }
    }
  ],

  // Shown as the mission log (newest first).
  experience: [
    {
      org: "Electify",
      role: "Full-Stack Developer Intern",
      dates: "Jun 2026 – Sep 2026",
      points: [
        "Engineered 2FA and password management across a FoalTS API and two React front-ends: TOTP enrollment, verification and password reset with encrypted secrets and schema migrations.",
        "Built an observer portal for real-time election monitoring, with a live-statistics API endpoint and results dashboard.",
        "Delivered configurable pass/fail thresholds for referendum votes across the calculation engine, charts and UI; resolved 30+ backlog issues."
      ]
    },
    {
      org: "MyCentrality",
      role: "Web Design Intern",
      dates: "Dec 2023 – Jun 2024",
      points: [
        "Redesigned navigation flows across the platform, cutting workflow errors and the steps users needed to complete tasks by 40%.",
        "Refactored 50+ UI pages in Figma with a cross-functional team of 7, unifying the platform's visual design."
      ]
    }
  ],

  // The loadout panel. Add or rename groups freely.
  skills: [
    { group: "Languages", items: ["Python", "Java", "JavaScript", "TypeScript", "C", "C++", "HTML/CSS"] },
    { group: "Frameworks", items: ["React", "Next.js", "Node.js", "FoalTS", "Zustand", "Qt"] },
    { group: "Databases", items: ["PostgreSQL (PostGIS)", "SQLite"] },
    { group: "Tools", items: ["Git", "GitHub", "Vite", "Figma"] },
    { group: "Concepts", items: ["REST APIs", "Auth & RBAC (TOTP 2FA)", "Geospatial queries", "Unit testing"] }
  ],

  // Lines chibi-you says when clicked (cycles in order).
  chibiLines: [
    "Hey! I'm Reise. Thanks for stopping by!",
    "BeaconSD took 2nd place at the SanD Hackathon. Try pulling it from the warp!",
    "Last summer I shipped 2FA and a live election dashboard at Electify.",
    "I'm a CS student at UC Irvine, graduating in 2028.",
    "Looking for 2027 internships. My email is at the bottom!"
  ],

  // Tips from Pip, the companion drone in the corner.
  pipTips: [
    "Hi, I'm Pip! Recruiters: the Resume button up top opens Reise's resume as a PDF.",
    "Warp to reveal a random project. Every project is also in the collection below.",
    "Hover a project card to light it up, then open \"What I built\" for details.",
    "Click chibi Reise for a hello.",
    "There are achievements hidden around the page. Check the star counter up top."
  ],

  // About me: an intro line plus "side quest" cards. Add as many cards as you like.
  about: {
    intro: "Outside of code, I'm usually planning the next trip, hanging out with friends, or deep in a game's story. Here's what keeps me busy.",
    interests: [
      { title: "Explorer", text: "I love to travel, whether it's a weekend in-state, a road trip one state over, or a flight to another country." },
      { title: "People person", text: "Meeting new people and spending time with friends recharges me, and it makes me a better teammate too." },
      { title: "Gacha storyteller", text: "My quiet time goes to gacha games. I get immersed in their stories and love pulling for the characters I connect with." },
      { title: "FPS veteran", text: "I grew up on shooters, and they're still my go-to for some competitive fun." },
      { title: "Leveling up", text: "Currently studying for CompTIA Security+ and AWS Certified Cloud Practitioner." },
      { title: "Musician, again", text: "I recently picked the violin and piano back up." }
    ]
  }
};
