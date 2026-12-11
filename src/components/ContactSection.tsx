"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Mail } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const { profile, contactSection } = siteContent;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = topic
      ? `[Portfolio] ${topic} — ${name.trim() || "Inquiry"}`
      : `[Portfolio] Message from ${name.trim() || "Visitor"}`;

    const bodyLines = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      topic ? `Topic: ${topic}` : null,
      "",
      message.trim(),
    ].filter((line): line is string => line !== null);

    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    setSubmittedNotice(true);
    window.location.href = mailtoUrl;
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 pt-7 pb-12 sm:pt-9 sm:pb-14 lg:pt-12 lg:pb-16"
    >
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="rounded-2xl border border-navy-border bg-navy-surface p-6 text-navy-foreground shadow-sm sm:p-9 lg:p-11"
        >
          <div className="mx-auto max-w-2xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-contrast-accent-text uppercase">
              {contactSection.eyebrow}
            </p>

            <h2
              id="contact-heading"
              className="font-display mt-3 text-[clamp(2.5rem,4.8vw,3.75rem)] font-extrabold tracking-tight uppercase leading-[0.92]"
            >
              <span className="block text-navy-foreground">
                {contactSection.headingTop}
              </span>
              <span className="block text-navy-muted/40">
                {contactSection.headingBottom}
              </span>
            </h2>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4 sm:mt-7">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium text-navy-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-navy-border bg-navy-subtle px-4 py-3 text-sm text-navy-foreground placeholder:text-navy-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/35"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium text-navy-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className="w-full rounded-xl border border-navy-border bg-navy-subtle px-4 py-3 text-sm text-navy-foreground placeholder:text-navy-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/35"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="mb-2 block text-xs font-medium text-navy-muted"
                >
                  Inquiry
                </label>
                <div className="relative">
                  <select
                    id="contact-topic"
                    name="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-navy-border bg-navy-subtle px-4 py-3 pr-10 text-sm text-navy-foreground transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/35"
                  >
                    <option value="">Select...</option>
                    {contactSection.topics.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-navy-muted"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium text-navy-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Message"
                  className="w-full resize-y rounded-xl border border-navy-border bg-navy-subtle px-4 py-3 text-sm text-navy-foreground placeholder:text-navy-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/35"
                />
              </div>

              <button
                type="submit"
                data-magnetic
                className="w-full cursor-pointer rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-xs transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-navy-surface"
              >
                {contactSection.ctaLabel}
              </button>

              {submittedNotice && (
                <p
                  role="status"
                  className="text-xs text-navy-muted"
                >
                  Opening your email client for{" "}
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-medium text-accent underline underline-offset-2"
                  >
                    {profile.email}
                  </a>
                  .
                </p>
              )}
            </form>

            {/* Direct Links Fallback */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-navy-border pt-6">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs font-medium text-navy-muted transition-colors hover:text-accent sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              >
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
