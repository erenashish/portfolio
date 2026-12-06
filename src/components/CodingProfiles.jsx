const profiles = [
  {
    name: "LeetCode",
    headline: "210 solved",
    lines: [
      "Easy 123 · Medium 79 · Hard 8",
      "Contest rating 1,410 · 5 contests",
      "Badges: 50 Days, 100 Days 2026",
      "Max streak: 64 days",
    ],
    link: "https://leetcode.com/u/Eren_ashish41/",
  },
  {
    name: "CodeChef",
    headline: "891 · 1★ (Div 4)",
    lines: [
      "Global rank 168614",
      "Country rank 163766",
      "4 contests participated",
    ],
    link: "https://www.codechef.com/users/erenashish_05",
  },
  {
    name: "GitHub",
    headline: "erenashish",
    lines: ["Java · Python · JavaScript · Dart", "Projects in AI, DSA and web"],
    link: "https://github.com/erenashish",
  },
];

export default function CodingProfiles() {
  return (
    <section id="coding-profiles" className="cp-section">
      <h2>Coding Profiles</h2>
      <div className="cp-grid">
        {profiles.map((p) => (
          <div className="cp-card" key={p.name}>
            <h3>{p.name}</h3>
            <p className="cp-big">{p.headline}</p>
            {p.lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
            <a href={p.link} target="_blank" rel="noopener noreferrer">
              View profile →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}