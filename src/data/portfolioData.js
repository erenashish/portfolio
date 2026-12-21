export const portfolioData = {
  brand: "<AS/>",
  hero: {
    statusBanner: "// B.TECH AI & ML · CCNA CERTIFIED · SEEKING INTERNSHIPS & PROJECTS",
    firstName: "AASHISH",
    lastName: "SINGH",
    tagline: "AI & ML Enthusiast — IT infrastructure, networking & intelligent systems.",
    pills: [
      { label: "SEEKING INTERNSHIPS", active: true },
      { label: "B.TECH AI & ML · CLASS OF 2028" },
      { label: "CCNA CERTIFIED" },
      { label: "NOIDA / REMOTE" },
    ],
    specializations: [
      "IT Infrastructure",
      "AI & Machine Learning",
      "Python · Java · Networking",
    ],
    socials: {
      linkedin: "https://www.linkedin.com/in/aashish-singh-7a1bbb335",
      github: "https://github.com/erenashish",
      leetcode: "https://leetcode.com/u/Eren_ashish41/",
      codechef: "https://www.codechef.com/users/erenashish_05",
      email: "eren.ashish@gmail.com",
    },
  },

  marqueeTop: [
    "PYTHON",
    "CCNA ROUTING & SWITCHING",
    "IT INFRASTRUCTURE",
    "AI & MACHINE LEARNING",
    "SERVER CONFIGURATION",
    "JAVA & DSA",
    "LINUX",
    "GITHUB",
    "HTML & CSS",
    "NETWORK SECURITY",
  ],

  stats: [
    { value: "210+", label: "LEETCODE SOLVED", color: "text-[#c1ff3b]" },
    { value: "CCNA", label: "CISCO CERTIFIED", color: "text-sky-400" },
    { value: "2+", label: "YRS HANDS-ON IT", color: "text-amber-400" },
    { value: "'28", label: "GRADUATING · B.TECH AI & ML", color: "text-purple-400" },
  ],

  about: {
    intro:
      "B.Tech AI & Machine Learning student with a real-world foundation in IT infrastructure, server administration, and Cisco networking. I learn by breaking things, reading packet logs, solving DSA daily, and building practical systems from the ground up.",
    terminal: {
      user: "aashish@dev ~ zsh",
      commands: [
        { cmd: "whoami", out: "aashish_singh - B.Tech AI & ML · CCNA certified" },
        { cmd: "cat focus.txt", out: "ai & ml systems · it infrastructure · dsa in java/python" },
        { cmd: "ls ~/projects", out: "ai-analytics-dashboard/  cloud-infra-lab/  net-monitor/" },
        { cmd: "tail -f build.log", out: "leetcode: 210+ solved (64d streak) ✓\nccna: routing & switching verified ✓", highlight: true },
        { cmd: "./seek --role internships", out: null },
      ],
    },
    education: [
      {
        school: "GL Bajaj Institute of Technology and Management",
        degree: "B.Tech, AI & Machine Learning · 2025 – 2028",
      },
      {
        school: "Government Polytechnic Lucknow",
        degree: "Diploma, Electrical, Electronics & Comm. Eng. · 2021 – 2024",
      },
    ],
    currently: [
      { label: "Building", value: "AI Analytics & Network Automation labs" },
      { label: "Practicing", value: "Daily DSA (LeetCode 210+ · 1410 rating)" },
      { label: "Seeking", value: "AI/ML, Software & Infra Internships" },
      { label: "Based in", value: "Noida, India — open to remote" },
    ],
    certifications: ["Cisco Certified Network Associate (CCNA) — Routing & Switching"],
    languages: "English · Hindi",
  },

  nowBuilding: [
    {
      badge: "IN PROGRESS",
      title: "AI Analytics Dashboard — real-time telemetry",
      description:
        "Interactive dashboard combining system/network metrics with ML-based anomaly detection. Built to bridge my IT infrastructure background with applied machine learning.",
      status:
        "Frontend layout & metric pipelines active. Integrating Python inference endpoints and alerting rules next.",
      targetId: "#work",
      linkText: "see it in selected work",
    },
    {
      badge: "DAILY PRACTICE",
      title: "DSA & ML Foundations — thinking in public",
      description:
        "Documenting every mental model I pick up across graphs, dynamic programming, Linux networking, and neural network fundamentals so nothing stays half-learned.",
      status:
        "210+ LeetCode problems solved, 64-day max streak, and growing a structured library of engineering notes below.",
      targetId: "#thinking",
      linkText: "read my thinking & learnings",
    },
  ],

  thinkingAndLearnings: [
    {
      id: "thought-1",
      date: "2026-12",
      category: "Networking",
      title: "Why OSI Layer debugging saves hours over random restarts",
      summary:
        "When a service is unreachable, guessing at the application layer wastes time. Bottom-up verification (link → IP → route → port → TLS) isolates the root cause in minutes.",
      takeaway: "Always prove L1–L4 reachability before blaming the application code.",
      content: [
        "Working as an IT Executive at Infocare Digital taught me that 80% of 'server is down' tickets are actually DNS, VLAN tagging, or firewall rule mismatches.",
        "My checklist every time something breaks: (1) ip link / interface state, (2) ping gateway, (3) traceroute / route table, (4) ss -tulpn or netcat on the target port, (5) application logs.",
        "Learning CCNA routing and switching wasn't just for a certificate — it gave me a mental map of how every packet actually travels.",
      ],
      tags: ["CCNA", "Troubleshooting", "OSI Model"],
    },
    {
      id: "thought-2",
      date: "2026-12",
      category: "AI & ML",
      title: "Garbage data breaks models faster than bad hyperparameters",
      summary:
        "Studying AI & ML in B.Tech showed me why data pipelines, feature scaling, and class balance matter way more than swapping architectures.",
      takeaway: "Inspect distributions and edge cases before touching model complexity.",
      content: [
        "Early on I assumed better accuracy meant picking a bigger model. In practice, missing values, data leakage between train/test splits, and unscaled features ruin results silently.",
        "Now my workflow starts with exploratory checks: null ratios, target leakage audit, baseline linear/tree model first, and only then iterating on architecture.",
        "Connecting this with my infra background: reliable ML is 70% clean data engineering and reproducible pipelines.",
      ],
      tags: ["Machine Learning", "Data Quality", "Python"],
    },
    {
      id: "thought-3",
      date: "2026-11",
      category: "DSA",
      title: "Pattern recognition > memorizing 200 solutions",
      summary:
        "Crossing 210+ problems on LeetCode clicked when I stopped memorizing code and started tagging problems by invariant: sliding window, monotonic stack, BFS/DFS, DP state.",
      takeaway: "If you can state the invariant in one English sentence, the code writes itself.",
      content: [
        "At 50 problems everything felt brand new. Around 150 problems I started noticing that most medium questions are combinations of 8–10 core patterns.",
        "Whenever I get stuck for more than 25 minutes, I write down *why* my initial intuition failed — that single note prevents repeating the same mistake in contests.",
        "Current focus: graph traversals, shortest paths, and clean state transitions in dynamic programming.",
      ],
      tags: ["LeetCode", "DSA", "Problem Solving"],
    },
    {
      id: "thought-4",
      date: "2026-11",
      category: "Mindset",
      title: "Ship · Break · Fix · Learn · Repeat",
      summary:
        "Passive tutorials create an illusion of competence. Real understanding only starts when you deploy, hit a weird error at 1 AM, and trace it to the source.",
      takeaway: "Every broken config or failing test is just tuition for systems intuition.",
      content: [
        "From diploma labs in Lucknow to managing live servers in Noida and now studying AI & ML at GL Bajaj, every jump happened when I took on something slightly outside my comfort zone.",
        "I keep this section of my portfolio as a living log of what I'm thinking about and learning — not just polished final outcomes, but the mental models behind them.",
      ],
      tags: ["Learning in Public", "Systems", "Growth"],
    },
  ],

  selectedWork: [
    {
      id: "project-01",
      number: "01",
      year: "2026",
      tag: "FEATURED · AI + INFRA",
      title: "AI Analytics Dashboard",
      description:
        "A unified observability and analytics interface designed to monitor system health, surface anomalies, and turn raw operational logs into clear visual insights. Bridges hands-on IT infrastructure experience with Python-driven AI/ML workflows.",
      metrics: [
        { value: "Real-Time", label: "METRIC STREAM" },
        { value: "Python", label: "ML BACKEND" },
        { value: "Modular", label: "COMPONENT UI" },
      ],
      pipeline: ["ingest", "clean", "analyze", "visualize", "alert"],
      outcome:
        "Structured a clean analytics workflow capable of surfacing latency spikes and resource bottlenecks before they impact users.",
      stack: ["Python", "React", "Tailwind", "Data Viz", "REST API"],
      github: "https://github.com/erenashish",
      live: null,
      terminalPreview: {
        header: "ANALYTICS · PIPELINE",
        badge: "ACTIVE",
        command: "$ python monitor.py --detect-anomalies",
        steps: ["ingest", "normalize", "score", "alert"],
        cardTitle: "ANOMALY REPORT",
        cardLines: [
          "1. Node-02 CPU spike (+42% over 5m baseline)",
          "2. Packet loss 0.02% · Interface eth0 healthy",
        ],
        stats: [
          { val: "99.9%", lbl: "UPTIME" },
          { val: "14ms", lbl: "AVG LATENCY" },
          { val: "0", lbl: "CRITICAL ALERTS" },
        ],
        log: [
          "[00:01] telemetry stream connected",
          "[00:03] baseline model loaded · ok",
          "[00:05] 3 metrics evaluated · healthy",
        ],
      },
    },
    {
      id: "project-02",
      number: "02",
      year: "2025",
      tag: "INFRASTRUCTURE · CCNA",
      title: "Enterprise Network & Server Lab",
      description:
        "Hands-on routing, switching, and server configuration architecture modeled on real production environments from my tenure as an IT Executive. Covers VLAN segmentation, OSPF/static routing, DHCP/DNS hardening, and automated health checks.",
      metrics: [
        { value: "CCNA", label: "VERIFIED LAB" },
        { value: "VLAN", label: "SEGMENTED" },
        { value: "Zero", label: "SPOF ROUTING" },
      ],
      pipeline: ["topology", "vlan", "routing", "hardening", "verify"],
      outcome:
        "Translated enterprise troubleshooting experience at Infocare Digital into repeatable, documented network configurations.",
      stack: ["CCNA", "Routing & Switching", "Linux", "Server Config", "DNS/DHCP"],
      github: "https://github.com/erenashish",
      live: null,
      terminalPreview: {
        header: "NETLAB · TOPOLOGY",
        badge: "VERIFIED",
        command: "$ show ip route && systemctl status network",
        steps: ["L1 link", "VLAN trunk", "OSPF", "ACL"],
        cardTitle: "HEALTH CHECK",
        cardLines: [
          "VLAN 10 (Corp) · VLAN 20 (Servers) · VLAN 30 (Mgmt)",
          "Gateway redundancy active · firewall rules enforced",
        ],
        stats: [
          { val: "3", lbl: "VLANS" },
          { val: "100%", lbl: "PING OK" },
          { val: "ACL", lbl: "ENFORCED" },
        ],
        log: [
          "[00:01] trunk ports up · 802.1Q active",
          "[00:02] ospf neighbor state FULL",
          "[00:04] dns + dhcp lease check passed",
        ],
      },
    },
  ],

  experienceTimeline: [
    {
      index: "EXP · 01",
      title: "IT Executive",
      org: "Infocare Digital Systems Pvt. Ltd.",
      period: "June 2024 – Aug 2025 · Noida",
      description:
        "Managed server configuration, network troubleshooting, and core IT infrastructure reliability across production environments.",
      tags: ["Server Config", "Networking", "IT Infra"],
    },
    {
      index: "EXP · 02",
      title: "Technology Intern",
      org: "Softpro India Computer Technologies",
      period: "Aug 2023 – Present · Lucknow",
      description:
        "Assisted on technical projects, applying software and hardware fundamentals in real industry workflows.",
      tags: ["Intern", "Python", "Web"],
    },
    {
      index: "EDU · 03",
      title: "B.Tech AI & ML",
      org: "GL Bajaj Institute of Tech & Mgmt",
      period: "Sept 2025 – July 2028",
      description:
        "Pursuing undergraduate engineering focused on Artificial Intelligence, Machine Learning, and algorithms.",
      tags: ["AI & ML", "DSA", "Python"],
    },
    {
      index: "EDU · 04",
      title: "Diploma ECE",
      org: "Government Polytechnic Lucknow",
      period: "Aug 2021 – June 2024",
      description:
        "Built a strong hardware, electronics, and communication systems foundation before pivoting into IT & AI.",
      tags: ["Electronics", "Systems", "Comm"],
    },
  ],

  stack: [
    {
      group: "LANGUAGES",
      items: [
        { name: "Python", sub: "AI, ML & scripting" },
        { name: "Java", sub: "DSA & OOP" },
        { name: "JavaScript", sub: "web interfaces" },
        { name: "HTML / CSS", sub: "responsive UI" },
      ],
    },
    {
      group: "AI & MACHINE LEARNING",
      items: [
        { name: "ML Foundations", sub: "models & evaluation" },
        { name: "Data Analysis", sub: "cleaning & features" },
        { name: "Python AI Stack", sub: "pipelines & APIs" },
        { name: "Prompting & LLMs", sub: "applied workflows" },
      ],
    },
    {
      group: "NETWORKING & INFRASTRUCTURE",
      items: [
        { name: "CCNA", sub: "routing & switching" },
        { name: "Server Config", sub: "deployment & ops" },
        { name: "IT Infrastructure", sub: "hardware & systems" },
        { name: "Linux & CLI", sub: "diagnostics & shell" },
      ],
    },
    {
      group: "TOOLS & PLATFORMS",
      items: [
        { name: "Git & GitHub", sub: "version control" },
        { name: "React & Vite", sub: "modern frontend" },
        { name: "LeetCode", sub: "210+ DSA solved" },
        { name: "VS Code", sub: "daily editor" },
      ],
    },
  ],
};
