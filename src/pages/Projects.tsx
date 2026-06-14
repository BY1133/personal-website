import { useEffect, useMemo, useState } from "react";
import {
  ExternalLink,
  GitFork,
  Github,
  Loader2,
  Star,
} from "lucide-react";
import { profile } from "../data/profile";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
}

const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Java: "#b07219",
  "C#": "#178600",
  "C++": "#f34b7d",
  Go: "#00ADD8",
  Rust: "#dea584",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Ruby: "#701516",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Shell: "#89e051",
  "Jupyter Notebook": "#DA5B0B",
};

type SortKey = "stars" | "updated";

export default function Projects() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [sort, setSort] = useState<SortKey>("updated");
  const [includeForks, setIncludeForks] = useState(false);

  useEffect(() => {
    fetch(
      `https://api.github.com/users/${profile.githubUsername}/repos?per_page=100`
    )
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API error");
        return res.json();
      })
      .then((data: Repo[]) => setRepos(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const visible = useMemo(() => {
    const filtered = repos.filter((r) => includeForks || !r.fork);
    return [...filtered].sort((a, b) =>
      sort === "stars"
        ? b.stargazers_count - a.stargazers_count
        : new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );
  }, [repos, sort, includeForks]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="animate-fade-up max-w-2xl">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          My <span className="text-primary">Projects</span>
        </h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          A collection of projects I've been working on — pulled live from my
          GitHub. From AI experiments to learning resources, here's what keeps
          me busy.
        </p>
      </div>

      <div className="animate-fade-up-delay-1 mt-8 flex flex-wrap items-center gap-3">
        <div className="flex rounded-xl border border-border bg-card p-1">
          <button
            onClick={() => setSort("updated")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              sort === "updated"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Recently Updated
          </button>
          <button
            onClick={() => setSort("stars")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              sort === "stars"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Most Stars
          </button>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-muted-foreground">
          <input
            type="checkbox"
            checked={includeForks}
            onChange={(e) => setIncludeForks(e.target.checked)}
            className="h-4 w-4 accent-[var(--primary)]"
          />
          Include forks
        </label>
      </div>

      {loading && (
        <div className="flex items-center justify-center gap-2 py-24 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading projects...
        </div>
      )}

      {error && (
        <div className="py-24 text-center text-muted-foreground">
          Failed to load projects. Please try again later, or visit my{" "}
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-primary hover:underline"
          >
            GitHub profile
          </a>{" "}
          directly.
        </div>
      )}

      {!loading && !error && (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold break-all group-hover:text-primary">
                  {repo.name}
                </h3>
                <Github className="h-4 w-4 shrink-0 text-muted-foreground" />
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {repo.description ?? "No description yet."}
              </p>
              <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                {repo.language && (
                  <span className="flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor:
                          languageColors[repo.language] ?? "#8b8b8b",
                      }}
                    />
                    {repo.language}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5" />
                  {repo.stargazers_count}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork className="h-3.5 w-3.5" />
                  {repo.forks_count}
                </span>
                {repo.homepage && (
                  <ExternalLink className="ml-auto h-3.5 w-3.5" />
                )}
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
