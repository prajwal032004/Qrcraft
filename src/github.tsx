import { FaGithub } from "react-icons/fa";
import { Star } from "lucide-react";
import { repositoryUrl } from "./repository";

export function GitHubLink({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href={repositoryUrl}
      target="_blank"
      rel="noopener noreferrer"
      title="Open QRcrafto on GitHub to star the project"
      aria-label="Star QRcrafto on GitHub (opens in a new tab)"
      className={compact ? "githubFooter" : "githubStar"}
    >
      <FaGithub size={18} aria-hidden="true" />
      <span>{compact ? "GitHub" : "Star on GitHub"}</span>
      {!compact && <Star size={15} aria-hidden="true" />}
    </a>
  );
}
