import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { BLOG_REPOSITORY, PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="bg-[#08090B] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wide text-[#D4A853]">
              Contact &amp; Collaboration
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              Let&apos;s Build Something Meaningful.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#9297A1]">
              Open to conversations around backend engineering, software
              architecture, low-level design, and systems-focused roles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-[#F4F4F5] px-5 py-2.5 text-sm font-medium text-[#08090B] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap shrink-0"
            >
              <Mail className="h-4 w-4" />
              <span>Send Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-md border border-[#2A303C] bg-[#101216] px-4 py-2.5 text-sm font-medium text-[#F4F4F5] transition-colors hover:border-[#D4A853]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#D4A853]" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#9297A1]" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Clean Contact & Links Grid */}
        <div className="mt-14 grid grid-cols-1 border-t border-l border-[#1E222A] sm:grid-cols-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="group flex flex-col justify-between border-r border-b border-[#1E222A] bg-[#101216]/60 p-6 transition-colors hover:bg-[#101216] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4A853]"
          >
            <span className="font-mono text-[11px] text-[#656B76]">Email</span>
            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="truncate text-sm font-medium text-[#F4F4F5] group-hover:text-[#D4A853]">
                {PROFILE.email}
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#656B76] group-hover:text-[#D4A853]" />
            </div>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between border-r border-b border-[#1E222A] bg-[#101216]/60 p-6 transition-colors hover:bg-[#101216] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4A853]"
          >
            <span className="font-mono text-[11px] text-[#656B76]">GitHub</span>
            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="truncate text-sm font-medium text-[#F4F4F5] group-hover:text-[#D4A853]">
                github.com/{PROFILE.githubHandle}
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#656B76] group-hover:text-[#D4A853]" />
            </div>
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between border-r border-b border-[#1E222A] bg-[#101216]/60 p-6 transition-colors hover:bg-[#101216] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4A853]"
          >
            <span className="font-mono text-[11px] text-[#656B76]">
              LinkedIn
            </span>
            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="truncate text-sm font-medium text-[#F4F4F5] group-hover:text-[#D4A853]">
                Connect on LinkedIn
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#656B76] group-hover:text-[#D4A853]" />
            </div>
          </a>

        </div>

        {/* Quiet Copyright & Site Links */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#1E222A] pt-8 text-xs text-[#656B76] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Engineered with clarity
            and systems thinking.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={BLOG_REPOSITORY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F4F5]"
            >
              Blog Repository
            </a>
            <a
              href={BLOG_REPOSITORY.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F4F5]"
            >
              Blog of Open Source
            </a>
            <a
              href="https://www.youtube.com/@writecodereadcode"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F4F5]"
            >
              YouTube
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F4F5]"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
