// ============================================================
//  PORTFOLIO CONTENT — edit this file to change what the site shows.
//  Everything on the page is rendered from this one object.
//  Plain text only (no HTML); the site escapes it for you.
// ============================================================
window.PORTFOLIO = {
  name: "Reise Young",
  title: "Software Engineer Intern",
  tagline: "Full-stack developer who likes turning messy real-world data into tools people can trust: election software, accessibility maps and route planners.",
  // Optional: path to a photo or avatar image (e.g. "me.png"). Leave "" to show initials.
  avatar: "",

  // The "character card" in the hero. Fun labels, real facts.
  profile: {
    path: "Full-Stack",
    school: "University of California, Irvine",
    degree: "B.S. Computer Science",
    graduation: "June 2028",
    gpa: "3.61",
    coursework: ["Data Structures & Algorithms", "ML / Data Mining", "Operating Systems"],
    status: "" // edit or set to "" to hide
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
      links: { devpost: "https://devpost.com/software/beacon-sd", repo: "https://github.com/Ryoung04/SanD-Hackathon-Project", demo: "" },
      // Case-study page (projects/beaconsd.html). Delete this block to hide the page link.
      caseStudy: {
        page: "projects/beaconsd.html",
        headline: "Warning wheelchair users about sidewalk barriers, with every warning traced back to a city record.",
        facts: [["2nd", "Place at SanD Hacks 2026"], ["670+", "Geolocated Warnings"], ["3", "City Data Sources Merged"], ["~25 h", "Built by a Team of 3"]],
        myRole: "Data & backend: city data imports, the shared record format, the Neon/PostGIS API, and branch-validated refreshes.",
        problem: [
          "Map apps don't tell you if a crossing is missing a curb ramp, if a sidewalk is closed for construction, or if a neighbor reported broken pavement. For a wheelchair user, any of these can turn a short trip into a dead end.",
          "San Diego publishes much of this, but it's spread across three systems with different formats, dates and levels of reliability. BeaconSD puts them on one map and is honest about what each record does and doesn't prove."
        ],
        built: [
          "One map of potential barriers from the city's accessibility inventory, active traffic-control permits and 311 reports.",
          "Every warning shows its publisher, source date, a link to the original record and its verification status.",
          "Route warnings: plan a pedestrian route and see barriers within 30 m of it, labeled as approximate.",
          "A trust panel per source with current vs. outdated counts and the last refresh time.",
          "Extras from teammates: an AI evidence brief that cites every claim, read-aloud for on-screen text, and a 3D map."
        ],
        pipeline: [
          ["Import", "Scripts pull the city's ArcGIS layers, permits and the 311 export for the downtown study area."],
          ["Normalize", "Each record becomes one shared observation format with a stable ID, GeoJSON geometry, source link, dates and status."],
          ["Validate", "Records are checked before saving. AI or community records can never be stored as confirmed."],
          ["Store", "Neon Postgres with PostGIS spatial indexes."],
          ["Serve", "REST endpoints for map-area queries (paginated) and barriers near a route."]
        ],
        highlights: [
          ["Safe Data Refreshes with Database Branches", "Each import runs on a temporary Neon branch. Counts are checked there, and production is only replaced once validation passes. Records that disappear from a source are marked outdated instead of deleted, expired permits are hidden, and every run is logged."],
          ["Spatial Queries That Scale", "PostGIS indexes serve bounding-box queries for the visible map area with cursor pagination. A geography distance query (ST_DWithin) finds every barrier within 30 m of a planned route."],
          ["Warn, Don't Pretend", "Curb-ramp data is intersection-level, so it doesn't say which corner is affected. Barriers are shown as warnings and never used to silently reroute, and a missing marker means no record, not no barrier."]
        ],
        sources: [
          ["City Accessibility Inventory", "The city lists a curb-ramp deficit at this intersection", "Which corner, or that it's still missing today"],
          ["Traffic-Control Permits", "A permitted traffic-control plan exists for these dates", "That the sidewalk is actually closed"],
          ["311 Reports", "A resident reported a sidewalk issue", "That it's verified, or that closed means repaired"]
        ],
        stack: ["Next.js 14", "TypeScript", "React", "MapLibre GL", "Neon Postgres", "PostGIS", "Neon branching", "Vitest"],
        // Add your own takeaways here to show a "What I learned" section.
        learned: []
      }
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
      org: "Pipeline",
      link: "https://pipelineco.org/",
      role: "Board Member, Logistics Team",
      dates: "2026 – Present",
      points: [
        "Board member for Pipeline, a free, fellow-led community of 50+ undergrads across UCI, UCR and UCLA that helps underrepresented students in tech go from campus to career.",
        "Plan and run community events on the logistics team, coordinating with the board on scheduling, venues and turnout.",
        "Joining the Fellowship program to support fellow students with resume reviews, mock interviews and internship strategy."
      ]
    },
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
    { group: "Concepts", items: ["REST APIs", "Auth & RBAC (TOTP 2FA)", "Geospatial Queries", "Unit Testing"] }
  ],

  // Lines chibi-you says when clicked (cycles in order).
  chibiLines: [
    "Oh, hey there! I'm Reise. Thanks so much for stopping by!",
    "Fun fact: games are the reason I got into coding. I share more about that in About Me!",
    "If you're curious how I got here, Story So Far walks through it all, starting in 2021.",
    "Lately I've been playing HSR, Valorant and GTA VI. What have you been playing?",
    "I love exploring new places! Scroll down to Snapshots to see a few of my favorite trips.",
    "One day I'd love to build game worlds people get lost in. My Roblox game is a first step!",
    "Thanks for hanging out! If you want to chat, come say hi in Contact & Socials."
  ],

  // Tips from Pip, the companion drone in the corner.
  pipTips: [
    "Hi, I'm Pip! Recruiters: the Resume button up top opens Reise's resume as a PDF.",
    "Warp to reveal a random project. Every project is also in the collection below.",
    "Hover a project card to light it up, then open \"What I Built\" for details.",
    "Click chibi Reise for a hello.",
    "There are achievements hidden around the page. Check the star counter up top."
  ],

  // "Story so far" timeline, oldest first. Set future: true for goals that haven't happened yet.
  journey: [
    { when: "2021", title: "First Line of Code", text: "Took AP Computer Science in high school and wrote my first programs." },
    { when: "Dec 2023", title: "First Internship: MyCentrality", text: "Web Design Intern. Redesigned navigation flows that cut user steps by 40% and refactored 50+ pages in Figma with a team of 7." },
    { when: "Jun 2026", title: "Full-Stack at Electify", text: "Shipped TOTP two-factor auth, a live election observer portal, and configurable referendum thresholds across a FoalTS API and two React apps." },
    { when: "Nov 2026", title: "2nd Place at SanD Hacks", text: "Built the data pipeline and backend for BeaconSD, an accessibility map for wheelchair users, in about 25 hours." },
    { when: "Now", title: "Board Member at Pipeline", text: "Joined the board of a fellow-led community of 50+ undergrads across UCI, UCR and UCLA, planning events that help students in tech land internships." },
    { when: "2027", title: "Next Chapter", text: "Earning Security+ and AWS Cloud Practitioner, and building my first Roblox game.", future: true },
    { when: "Jun 2028", title: "B.S. Computer Science, UC Irvine", text: "Expected graduation.", future: true }
  ],

  // About me: an intro line plus "side quest" cards. Add as many cards as you like.
  // Your story, shown in the "About me" section with your photo.
  story: {
    photo: "img/reise.jpg",
    photoAlt: "Reise sitting in a cozy café corner",
    paragraphs: [
      "Growing up, I was always deep in some game. Every time I played, it felt like stepping into another world, and I'd find myself genuinely connecting with the characters I was playing as.",
      "Eventually I got curious about the other side of the screen: who builds these worlds, and how? That question is what pulled me into Computer Science. I want to be part of a team that makes games and help build worlds other people can lose themselves in, the same way I did."
    ],
    next: {
      title: "Up Next: My Own Roblox Game",
      text: "A story-driven game I'm planning now. It's a side project to test myself on every part of what makes a game stick: gameplay that's fun to come back to, holding players' attention, and a story with characters people care about."
    }
  },

  // "Currently" card in the About me section. Update the date when you change it.
  currently: {
    updated: "Dec 2026",
    items: [
      { label: "Learning", text: "Getting more out of AI models for everyday tasks, and how AI works under the hood" },
      { label: "Playing", text: "Honkai: Star Rail, Valorant, GTA VI and Roblox" },
      { label: "Building", text: "This portfolio, one revamp at a time" }
    ]
  },

  about: {
    intro: "A few things I'm into when I'm away from the keyboard (or at least away from work).",
    interests: [
      { title: "Travel", slug: "travel", img: "img/travel-aurora.jpg", alt: "Reise standing under the northern lights in a snowy forest", text: "Whether it's a quick in-state trip, a drive to the next state over, or a flight abroad, I'm always planning the next one." },
      { title: "Friends and New People", slug: "friends", img: "img/friends-bonfire.jpg", alt: "Reise with a big group of friends at a beach bonfire at night", text: "I enjoy meeting new people and spending time with friends." },
      { title: "Gaming", slug: "gaming", img: "img/gaming-omori.jpg", alt: "Drawing of the OMORI cast lying in a circle on the grass", text: "Gacha games for their stories and characters, and shooters, which I grew up playing." },
      { title: "Certifications", slug: "certifications", text: "Studying for CompTIA Security+ and AWS Certified Cloud Practitioner." }
    ],

    // Each card opens its own page in side/<slug>.html. Words here are drafts: edit freely.
    pages: {
      travel: {
        headline: "Always planning the next trip.",
        paragraphs: [
          "Some of my favorite memories come from being somewhere new. It could be a quick in-state trip, a drive to the next state over, or a long flight abroad. I like wandering without a strict plan, trying the local food and finding the spots that aren't in every guide.",
          "Traveling also keeps me curious. Seeing how other places design their cities, transit and spaces gives me ideas for the worlds I want to build someday."
        ],
        chips: ["Singapore", "Japan", "Chasing the Northern Lights", "Road Trips"],
        photos: ["img/travel-aurora.jpg", "img/g-snow.jpg", "img/g-husky.jpg", "img/g-marinabay.jpg", "img/g-torii.jpg", "img/g-overlook.jpg", "img/g-train.jpg", "img/g-tunnel.jpg", "img/g-jelly.jpg", "img/g-coast.jpg"]
      },
      friends: {
        headline: "The people make it.",
        paragraphs: [
          "I enjoy meeting new people and spending time with friends, whether that's a late-night beach bonfire, a hike, or just sitting around a table over good food.",
          "The same goes for work. My favorite projects, like BeaconSD, came from building something with a team, and I like being the person who helps everyone feel like part of the group."
        ],
        photos: ["img/friends-bonfire.jpg", "img/g-lajolla.jpg", "img/g-hike.jpg", "img/g-cafe.jpg", "img/g-sushi.jpg"]
      },
      gaming: {
        headline: "Games are what got me into all of this.",
        paragraphs: [
          "Growing up, I was always deep in some game. Gacha games pull me in with their stories and characters, and shooters are what I grew up playing with friends.",
          "These days I play with a second goal in mind: figuring out what makes a game stick, so I can build my own. That starts with the story-driven Roblox game I'm planning now."
        ],
        shelf: true,
        // Extra apps on the Gaming PC. Edit freely.
        pc: {
          devlog: {
            title: "Untitled Story Game",
            status: "Planning",
            engine: "Roblox Studio",
            pitch: "A story-driven Roblox game. It's my side project to test myself on every part of what makes a game stick.",
            goals: ["Gameplay that's fun to come back to", "Holding players' attention from the first minute", "A story with characters people care about"],
            log: [
              { when: "Dec 2026", text: "Writing the story outline and sketching the main characters." },
              { when: "Next", text: "Learning Luau scripting and blocking out the first area in Roblox Studio." }
            ]
          },
          // Shown under the PC. Drafts: edit them so they sound like you.
          lessons: [
            { from: "Theorycrafting Team Builds", to: "Breaking Problems Down", text: "Planning the right team for a hard fight is a lot like debugging: split the problem into parts, test one change at a time, and keep what works." },
            { from: "Ranked Matches with Friends", to: "Clear Team Communication", text: "Shooters taught me to give short, clear callouts and stay calm when a round goes wrong. The same habits help in stand-ups and code reviews." },
            { from: "Story-Driven Games", to: "Caring About the User", text: "The games I remember most made me feel something. I try to build software the same way, thinking about the person on the other side of the screen." }
          ],
          roadmap: [
            { step: "Play and Study", text: "Figure out what makes my favorite games stick.", state: "done" },
            { step: "Write the Story", text: "Outline the plot and sketch the main characters.", state: "now" },
            { step: "Learn Roblox Studio", text: "Pick up Luau scripting and the editor.", state: "next" },
            { step: "First Playable Area", text: "Build one small area that's fun to explore.", state: "next" },
            { step: "Playtest with Friends", text: "Watch people play, take notes, and fix what's confusing.", state: "next" },
            { step: "Launch", text: "Publish the first chapter on Roblox.", state: "next" }
          ],
          // "Save Files": your gaming eras, oldest first. games must match titles in the shelf list. Drafts.
          saves: [
            { era: "Handheld Days", games: ["Pokémon (3DS & Switch)", "Terraria"], text: "Where it started: catching everything I could and digging way too deep into worlds I built myself." },
            { era: "Squad Up", games: ["Valorant"], text: "Shooters with friends, the games I grew up playing. This is where I learned to talk through a plan and play as a team." },
            { era: "Story Worlds", games: ["Honkai: Star Rail", "Genshin Impact", "Wuthering Waves", "Omori"], text: "Games that pulled me in with their characters and stories, and made me wonder how people build them." },
            { era: "Builder Mode", games: ["Roblox"], text: "Now I play with a notebook open, taking notes for the Roblox game I'm planning.", current: true }
          ],
          bin: [
            { name: "sleep_schedule.txt", note: "Corrupted after one more match." },
            { name: "one_more_game.exe", note: "Ran 14 times tonight." },
            { name: "pity_counter.log", note: "Too painful to keep." },
            { name: "patience_for_loading_screens.dll", note: "Missing." }
          ]
        }
      },
      certifications: {
        headline: "Leveling up outside of class.",
        paragraphs: [
          "Working on two-factor login at Electify and on BeaconSD's cloud database got me interested in how systems stay secure and how they run in the cloud. I'm studying for these two certifications to build a solid base in both."
        ],
        certs: [
          { name: "CompTIA Security+", status: "Studying", covers: ["Threats, attacks and vulnerabilities", "Network and system security", "Identity and access management", "Incident response and risk"] },
          { name: "AWS Certified Cloud Practitioner", status: "Studying", covers: ["Cloud concepts and how AWS is organized", "Core AWS services", "Security and shared responsibility", "Pricing and billing"] }
        ],
        note: "Badges will go here once I pass."
      }
    }
  },

  // Game Library on the Gaming page. Each entry is a game icon on the PC screen; click one to launch it.
  // color/ink are the icon colors. Edit the words freely, they're drafts.
  shelf: [
    { title: "Honkai: Star Rail", art: "rail", genre: "Turn-Based RPG", status: "Playing Now", color: "#1f3f8f", ink: "#f2d27a",
      why: "The stories and characters are what keep me coming back. Every new update feels like opening the next chapter of a book.",
      borrow: "How every character feels like a real person with their own story, not just a set of stats." },
    { title: "Genshin Impact", art: "wind", genre: "Open-World RPG", status: "Played", color: "#2f6f8f", ink: "#f4e3b0",
      why: "Exploring a huge, beautiful world and finding something new over every hill.",
      borrow: "Rewarding curiosity. There's almost always something waiting if you wander off the path." },
    { title: "Wuthering Waves", art: "wave", genre: "Open-World Action RPG", status: "Played", color: "#1c1f2e", ink: "#7fe3d8",
      why: "Fast, flashy combat that feels great to master.",
      borrow: "Combat that feels smooth and responsive, so getting better is fun on its own." },
    { title: "Omori", art: "bulb", genre: "Psychological RPG", status: "Finished", color: "#eceaf4", ink: "#1b1b2a",
      why: "A small game with a story that hits harder than most big ones. It stayed with me long after the credits.",
      borrow: "Letting the art style and music carry the emotion, and a twist that makes you want to play it again." },
    { title: "Cyberpunk 2077", short: "Cyberpunk", art: "neon", genre: "Open-World RPG", status: "Played", color: "#f3e600", ink: "#14141a",
      why: "A city so detailed it feels like a character of its own, with choices that change your story.",
      borrow: "Side stories that are as memorable as the main one." },
    { title: "Fallout Series", short: "Fallout", art: "gear", genre: "Open-World RPG", status: "Played", color: "#2b5aa8", ink: "#f6d64a",
      why: "Wandering a strange world and piecing together what happened through the things left behind.",
      borrow: "Telling a story through the world itself: notes, rooms and small details players discover on their own." },
    { title: "Valorant", art: "aim", genre: "Tactical Shooter", status: "Playing Now", color: "#c8323c", ink: "#fff3f0",
      why: "I grew up on shooters, and this is the one I keep coming back to with friends.",
      borrow: "Clean, readable gameplay where every round feels fair and every win feels earned." },
    { title: "Grand Theft Auto VI", short: "GTA VI", art: "palm", genre: "Open World", status: "Playing Now", color: "#6a3fa0", ink: "#ffd9a8",
      why: "An open world that feels alive. There's always something happening around the next corner.",
      borrow: "Building a world through small details, so it feels lived-in instead of just big." },
    { title: "Terraria", art: "pixel", genre: "Sandbox Adventure", status: "Played", color: "#3f7a3a", ink: "#f1e3b5",
      why: "Starting with nothing and slowly building, digging and fighting your way to something huge.",
      borrow: "A progression loop that always gives you one more goal to chase." },
    { title: "Pokémon (3DS & Switch)", short: "Pokémon", art: "handheld", genre: "Creature-Collecting RPG", status: "Grew Up Playing", color: "#d63a3a", ink: "#ffffff",
      why: "Where it all started. Catching, training and building a team was the first game loop I fell in love with.",
      borrow: "Collecting and team-building that makes every player's journey feel like their own." },
    { title: "Roblox", art: "blocks", genre: "Sandbox · Creation", status: "Playing and Building", color: "#2c2f36", ink: "#e8f1f4",
      why: "It's where I play with friends, and where I'm starting to build my own story-driven game.",
      borrow: "How fast you can go from an idea to something people can actually play and share." }
  ],

  // Photo library. The Travel and Friends pages use these photos (and their alt text).
  // Set galleryOnHome: true to show them as a sliding strip on the main page too.
  galleryOnHome: false,
  gallery: [
    { src: "img/g-snow.jpg", alt: "Reise standing in deep snow by a misty river" },
    { src: "img/g-husky.jpg", alt: "Reise in snow gear taking a selfie with a husky" },
    { src: "img/g-hike.jpg", alt: "Reise and friends at a lookout over a quarry lake" },
    { src: "img/g-overlook.jpg", alt: "Reise in a UC Irvine hoodie at a city overlook" },
    { src: "img/g-torii.jpg", alt: "A red torii gate standing in the sea, framed by pine branches" },
    { src: "img/g-coast.jpg", alt: "Reise sitting on boulders by the sea" },
    { src: "img/g-lajolla.jpg", alt: "Reise with four friends by the ocean" },
    { src: "img/g-train.jpg", alt: "Reise sitting on a train with a backpack" },
    { src: "img/g-tunnel.jpg", alt: "Reise looking up at sharks in an aquarium tunnel" },
    { src: "img/g-cafe.jpg", alt: "Reise and five friends in a café" },
    { src: "img/g-marinabay.jpg", alt: "Reise on a rooftop looking out at Marina Bay Sands" },
    { src: "img/g-jelly.jpg", alt: "Reise watching orange jellyfish in an aquarium tank" },
    { src: "img/g-sushi.jpg", alt: "Reise and friends at a sushi dinner" }
  ]
};
