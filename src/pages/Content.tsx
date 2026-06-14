import { BrainCircuit, Lightbulb, Music2, Rocket, Youtube } from "lucide-react";
import { profile } from "../data/profile";

const topics = [
  {
    Icon: BrainCircuit,
    title: "AI Engineering",
    text: "Practical deep-dives into building real AI systems — what works, what doesn't, and what I'm learning on the job.",
  },
  {
    Icon: Rocket,
    title: "Innovation in Practice",
    text: "How big ideas actually ship inside large organizations, and how to push the envelope wherever you work.",
  },
  {
    Icon: Lightbulb,
    title: "Career & Growth",
    text: "Lessons from my journey — from Ohio State to engineering AI solutions in the Fortune 100.",
  },
];

export default function Content() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="animate-fade-up max-w-2xl">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          My <span className="text-primary">Content</span>
        </h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          I'm building a home for my thoughts on AI, engineering, and
          innovation. Video content is on the way — here's where to find it
          when it drops.
        </p>
      </div>

      {/* Channel cards */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <a
          href={profile.links.youtube}
          className="group rounded-2xl border border-border bg-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
            <Youtube className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-2xl font-bold group-hover:text-primary">
            YouTube
          </h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Long-form videos on AI engineering, project walkthroughs, and ideas
            worth exploring.
          </p>
          <span className="mt-4 inline-block rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            🚧 Coming soon
          </span>
        </a>

        <a
          href={profile.links.tiktok}
          className="group rounded-2xl border border-border bg-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Music2 className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-2xl font-bold group-hover:text-primary">
            TikTok
          </h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Quick hits — AI news, tips, and behind-the-scenes of what I'm
            building.
          </p>
          <span className="mt-4 inline-block rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            🚧 Coming soon
          </span>
        </a>
      </div>

      {/* What to expect */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold tracking-tight">What to expect</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {topics.map(({ Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Notify CTA */}
      <section className="mt-16 rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        <h2 className="text-2xl font-bold">Want a heads-up when it launches?</h2>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">
          Drop me a line and I'll let you know the moment the first video goes
          live.
        </p>
        <a
          href={`mailto:${profile.email}?subject=Notify me when your content launches!`}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-105"
        >
          Notify Me
        </a>
      </section>
    </div>
  );
}
