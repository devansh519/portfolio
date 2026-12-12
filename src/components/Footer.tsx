"use client";

import { Mail } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { Dock, DockIcon, DockItem } from "@/components/ui/dock";

export function Footer() {
  const { profile } = siteContent;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-footer-border bg-footer-bg py-6 text-footer-foreground">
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

          <Dock
            maxScale={1.08}
            distance={90}
            ariaLabel="Footer social links"
            className="border-footer-border bg-navy-subtle/70"
          >
            <DockItem className="bg-navy-surface text-footer-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <DockIcon>
                  <GitHubIcon className="h-full w-full" />
                </DockIcon>
                <span>GitHub</span>
              </a>
            </DockItem>

            <DockItem className="bg-navy-surface text-footer-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <DockIcon>
                  <LinkedInIcon className="h-full w-full" />
                </DockIcon>
                <span>LinkedIn</span>
              </a>
            </DockItem>

            <DockItem className="bg-navy-surface text-footer-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <DockIcon>
                  <Mail className="h-full w-full" aria-hidden="true" />
                </DockIcon>
                <span>Email</span>
              </a>
            </DockItem>
          </Dock>
        </div>
      </Container>
    </footer>
  );
}
