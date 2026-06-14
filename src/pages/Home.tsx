import { Link } from "react-router-dom";
import {
  ArrowRight,
  BrainCircuit,
  Building2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Rocket,
  Sparkles,
} from "lucide-react";
import { profile } from "../data/profile";

const badges = [
  { label: "AI Engineering", Icon: BrainCircuit },
  { label: "Innovation", Icon: Rocket },
  { label: "Thought Leadership", Icon: Sparkles },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Hero */}
      <section className="grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="animate-fade-up text-lg font-medium text-primary">
            Hey there! 👋 I'm
          </p>
          <h1 className="animate-fade-up mt-2 text-5xl font-extrabold tracking-tight sm:text-6xl">
            {profile.name}
          </h1>
          <p className="animate-fade-up-delay-1 mt-4 text-xl font-medium text-muted-foreground">
            {profile.tagline}
          </p>
          <p className="animate-fade-up-delay-1 mt-4 max-w-lg leading-relaxed text-muted-foreground">
            {profile.intro}
          </p>

          <div className="animate-fade-up-delay-2 mt-6 flex flex-wrap gap-2">
            {badges.map(({ label, Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary"
              >
                <Icon className="h-4 w-4" />
                {label}
              </span>
            ))}
          </div>

          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-105"
            >
              View My Work
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 font-medium transition-colors hover:bg-secondary"
            >
              Get in Touch
            </Link>
          </div>

          <div className="animate-fade-up-delay-3 mt-8 flex items-center gap-2">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="animate-fade-up-delay-1 flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-primary/30 via-primary/10 to-transparent blur-2xl" />
            <img
              src="/headshot.png"
              alt={`Portrait of ${profile.name}`}
              className="relative h-64 w-64 rounded-full border-4 border-primary/20 object-cover shadow-2xl sm:h-80 sm:w-80"
            />
            <span className="absolute -bottom-2 -right-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium shadow-lg">
              📍 {profile.location}
            </span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 gap-4 pb-16 sm:grid-cols-3">
        {profile.stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
          >
            <p className="text-4xl font-extrabold text-primary">{stat.value}</p>
            <p className="mt-1 text-sm font-medium text-muted-foreground">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* Experience & Affiliations */}
      <section className="pb-16">
        <h2 className="text-3xl font-bold tracking-tight">
          Experience & Affiliations
        </h2>
        <p className="mt-2 text-muted-foreground">
          Where I've been and where I am{" "}
          <span className="font-medium text-primary">currently</span>.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {profile.experience.map((exp) => (
            <div
              key={exp.org}
              className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {exp.kind === "work" ? (
                    <Building2 className="h-6 w-6" />
                  ) : (
                    <GraduationCap className="h-6 w-6" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{exp.org}</h3>
                  <p className="text-sm font-medium text-primary">
                    {exp.role} · {exp.period}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {exp.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The little things */}
      <section className="pb-20">
        <h2 className="text-3xl font-bold tracking-tight">The little things</h2>
        <p className="mt-2 text-muted-foreground">
          A peek behind the screen — the stuff that doesn't show up on a résumé
          but makes me, me.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.littleThings.map((thing) => (
            <div
              key={thing.label}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-2xl">{thing.emoji}</span>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {thing.label}
              </p>
              <p className="mt-1 font-medium">{thing.value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
