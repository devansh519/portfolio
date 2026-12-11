import { Mail } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

export function Footer() {
  const { profile } = siteContent;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-footer-border bg-footer-bg py-6 text-footer-foreground">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-footer-muted sm:text-sm">
            <span className="font-semibold text-footer-foreground">
              {profile.name}
            </span>
            <span aria-hidden="true" className="text-accent">
              ·
            </span>
            <span>{profile.location}</span>
            <span aria-hidden="true" className="text-accent">
              ·
            </span>
            <span>© {currentYear}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="inline-flex items-center gap-1.5 text-sm text-footer-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-footer-bg rounded-sm"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="inline-flex items-center gap-1.5 text-sm text-footer-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-footer-bg rounded-sm"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${profile.email}`}
              data-magnetic
              className="inline-flex items-center gap-1.5 text-sm text-footer-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-footer-bg rounded-sm"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
