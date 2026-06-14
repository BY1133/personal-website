import { useState, type FormEvent } from "react";
import { CheckCircle2, Coffee, Handshake, Mail, Send } from "lucide-react";
import { profile } from "../data/profile";

const cards = [
  {
    Icon: Mail,
    title: "Email",
    description: "Drop me a line anytime",
    action: "Say hello",
    href: `mailto:${profile.email}`,
  },
  {
    Icon: Coffee,
    title: "Coffee Chat",
    description: "Let's grab virtual coffee",
    action: "Connect on LinkedIn",
    href: profile.links.linkedin,
  },
  {
    Icon: Handshake,
    title: "Collaborations",
    description: "Partnership opportunities",
    action: "Let's collaborate",
    href: `mailto:${profile.email}?subject=Collaboration opportunity`,
  },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isCollab, setIsCollab] = useState(false);
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = isCollab
      ? `Collaboration inquiry from ${name}`
      : `Hello from ${name}`;
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="animate-fade-up max-w-2xl">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Let's <span className="text-primary">Connect</span>
        </h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Have a project idea? Want to chat about AI? Interested in
          collaborating? Or just want to say hi? I'd love to hear from you!
        </p>
      </div>

      <div className="animate-fade-up-delay-1 mt-12 grid gap-6 md:grid-cols-3">
        {cards.map(({ Icon, title, description, action, href }) => (
          <a
            key={title}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="group rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-semibold group-hover:text-primary">
              {title}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            <p className="mt-3 text-sm font-medium text-primary">{action} →</p>
          </a>
        ))}
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-5">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-3"
        >
          <h2 className="text-2xl font-bold">Send a message</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Fill this out and it'll open your email app with everything
            pre-filled.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="message" className="text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What's on your mind?"
              className="mt-1.5 w-full resize-y rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={isCollab}
              onChange={(e) => setIsCollab(e.target.checked)}
              className="h-4 w-4 accent-[var(--primary)]"
            />
            This is regarding a collaboration
          </label>

          <button
            type="submit"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-105"
          >
            <Send className="h-4 w-4" />
            Send Message
          </button>

          {sent && (
            <p className="mt-4 flex items-center gap-2 text-sm font-medium text-green-600 dark:text-green-400">
              <CheckCircle2 className="h-4 w-4" />
              Message ready! Your email client should open with everything
              pre-filled.
            </p>
          )}
        </form>

        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold">Quick Response Promise</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              I'm always excited to connect with fellow builders, creators, and
              curious minds. I do my best to respond within a couple of days —
              usually faster, coffee permitting. ☕
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Prefer the direct route? Email me at{" "}
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-primary hover:underline"
              >
                {profile.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
