import { ArrowUpRight } from 'lucide-react';
import { CODING_PROFILES } from '../data/portfolioData';

export function ProblemSolvingSection() {
  return (
    <section
      id="problem-solving"
      className="border-b border-[#1E222A] bg-[#08090B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wide text-[#D4A853]">
              Competitive Programming &amp; Source Profiles
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              Consistency in Problem Solving.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#9297A1] lg:col-span-5">
            Algorithmic discipline sharpens how I analyze edge cases, worst-case
            time complexity, and data structure invariants in backend systems.
          </p>
        </div>

        {/* Technical Profile Matrix (no gamified badges or fabricated stats) */}
        <div className="mt-14 overflow-hidden rounded-lg border border-[#1E222A] bg-[#101216]">
          <div className="hidden grid-cols-12 border-b border-[#1E222A] bg-[#0C0E12] px-6 py-3 font-mono text-[11px] text-[#656B76] md:grid">
            <div className="col-span-3">Platform</div>
            <div className="col-span-3">Handle</div>
            <div className="col-span-4">Engineering Focus</div>
            <div className="col-span-2 text-right">Profile</div>
          </div>

          <div className="divide-y divide-[#1E222A]">
            {CODING_PROFILES.map((profile) => (
              <a
                key={profile.platform}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 gap-3 px-6 py-5 transition-colors duration-150 hover:bg-[#14171D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4A853] md:grid-cols-12 md:items-center md:gap-4"
              >
                <div className="md:col-span-3">
                  <div className="font-display text-base font-semibold text-[#F4F4F5] group-hover:text-[#D4A853]">
                    {profile.platform}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-[#656B76]">
                    {profile.environment}
                  </div>
                </div>

                <div className="md:col-span-3">
                  <span className="font-mono text-sm text-[#F4F4F5]/90">
                    {profile.handle}
                  </span>
                </div>

                <div className="md:col-span-4">
                  <p className="text-xs leading-relaxed text-[#9297A1]">
                    {profile.focus}
                  </p>
                </div>

                <div className="flex items-center justify-start md:col-span-2 md:justify-end">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9297A1] transition-colors group-hover:text-[#D4A853] whitespace-nowrap">
                    <span>Open Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
