import { Github, Linkedin, Mail, Music2, Youtube } from "lucide-react";
import { profile } from "../data/profile";

const socials = [
  { name: "GitHub", href: profile.links.github, Icon: Github },
  { name: "LinkedIn", href: profile.links.linkedin, Icon: Linkedin },
  { name: "YouTube", href: profile.links.youtube, Icon: Youtube },
  { name: "TikTok", href: profile.links.tiktok, Icon: Music2 },
  { name: "Email", href: `mailto:${profile.email}`, Icon: Mail },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 sm:px-6 md:flex-row md:justify-between">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. Built with ❤️ and lots of
          coffee.
        </p>
        <div className="flex items-center gap-1">
          {socials.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={name}
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
