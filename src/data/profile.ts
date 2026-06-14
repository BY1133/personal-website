// Central place for personal info — edit here and the whole site updates.

export const profile = {
  name: "Ben Yuskewich",
  firstName: "Ben",
  tagline: "AI Engineer | Thought Leader | Innovator",
  githubUsername: "BY1133",
  email: "yuskewichben@gmail.com",
  location: "Columbus, OH",
  links: {
    github: "https://github.com/BY1133",
    linkedin: "https://www.linkedin.com/in/ben-yuskewich-605bb41a5/",
    // TODO: replace these placeholders with real channel URLs when ready
    youtube: "#",
    tiktok: "#",
  },
  intro:
    "I build AI-powered solutions that solve real problems. By day I'm engineering intelligent systems at Nationwide; the rest of the time I'm exploring what's next in AI and sharing what I learn along the way.",
  experience: [
    {
      org: "Nationwide",
      role: "AI Engineer",
      period: "2022 – Present",
      detail:
        "Building and shipping AI-driven solutions for one of America's largest insurance and financial services companies.",
      kind: "work" as const,
    },
    {
      org: "The Ohio State University",
      role: "Alumnus",
      period: "Graduated",
      detail: "Proud Buckeye. Go Bucks! 🌰",
      kind: "school" as const,
    },
  ],
  stats: [
    { value: "4+", label: "Years in industry" },
    { value: "18+", label: "GitHub repos" },
    { value: "∞", label: "Ideas brewing" },
  ],
  // The fun, human stuff — swap these for whatever is true right now.
  littleThings: [
    { emoji: "📚", label: "Currently reading", value: "AI papers & a good thriller (recommendations welcome!)" },
    { emoji: "☕", label: "Fuel of choice", value: "Coffee, always" },
    { emoji: "🎧", label: "On repeat", value: "A little bit of everything" },
    { emoji: "🌍", label: "Roots & roams", value: "Columbus, OH 🌰" },
    { emoji: "🏋️", label: "Weekend mode", value: "Gym sessions & side projects" },
  ],
};
