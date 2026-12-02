import { ArrowUpRight } from 'lucide-react';
import { ENGINEERING_JOURNEY, PROFILE } from '../data/portfolioData';

export function JourneySection() {
  return (
    <section
      id="journey"
      className="border-b border-[#1E222A] bg-[#08090B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wide text-[#D4A853]">
              Engineering Progression
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              Engineering Journey.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#9297A1] lg:col-span-5">
            Experience, education, and engineering milestones maintained on
            LinkedIn.
          </p>
        </div>

        {ENGINEERING_JOURNEY.length > 0 ? (
          <div className="mt-14 border-t border-[#1E222A]">
            {ENGINEERING_JOURNEY.map((entry, idx) => (
              <div
                key={`${entry.title}-${entry.period}`}
                className="grid grid-cols-1 gap-4 border-b border-[#1E222A] py-8 lg:grid-cols-12 lg:gap-8"
              >
                <div className="flex items-baseline gap-3 lg:col-span-3">
                  <span className="font-mono text-xs text-[#D4A853] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-xs text-[#9297A1] tabular-nums">
                    {entry.period}
                  </span>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[#F4F4F5]">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#9297A1]">
                    {entry.organization}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-[#9297A1]">
                    {entry.context}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-[#656B76]">
                    {entry.focusAreas.map((area, aIdx) => (
                      <span
                        key={area}
                        className="inline-flex items-center gap-2.5"
                      >
                        <span className="text-[#9297A1]">{area}</span>
                        {aIdx < entry.focusAreas.length - 1 && (
                          <span aria-hidden="true">·</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-lg border border-[#1E222A] bg-[#101216] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-mono text-xs text-[#D4A853]">
                LinkedIn Profile
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#F4F4F5]">
                Experience &amp; Milestones on LinkedIn
              </h3>
              <p className="mt-1.5 font-mono text-xs text-[#9297A1]">
                {PROFILE.linkedinUrl}
              </p>
            </div>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#D4A853]/40 bg-[#D4A853]/10 px-4 py-2.5 text-xs font-medium text-[#D4A853] transition-colors hover:border-[#D4A853] hover:bg-[#D4A853]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap shrink-0"
            >
              <span>View LinkedIn Journey</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
