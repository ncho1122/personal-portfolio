import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex max-w-shell flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-ink text-[13px] font-bold text-white">
            {profile.displayName === "YOUR NAME" ? "YN" : profile.displayName.charAt(0)}
          </span>
          <span className="font-medium">{profile.displayName}</span>
          <span className="text-muted">© {year}</span>
        </div>

        <div className="flex items-center gap-5 text-sm text-muted">
          <a href={profile.socials.github} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center transition-colors hover:text-ink">
            GitHub
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center transition-colors hover:text-ink">
            LinkedIn
          </a>
          <a href="#home" className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-ink">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
