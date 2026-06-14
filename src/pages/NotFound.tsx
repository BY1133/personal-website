import { Link } from "react-router-dom";
import { Home, FolderGit2 } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-32 text-center sm:px-6">
      <p className="text-7xl font-extrabold text-primary">404</p>
      <h1 className="mt-4 text-3xl font-bold">Page Not Found</h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        Oops! The page you're looking for seems to have wandered off into the
        digital void.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-105"
        >
          <Home className="h-4 w-4" />
          Go Home
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 font-medium transition-colors hover:bg-secondary"
        >
          <FolderGit2 className="h-4 w-4" />
          Check Projects
        </Link>
      </div>
    </div>
  );
}
