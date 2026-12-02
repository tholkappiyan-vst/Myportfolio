import { TECHNICAL_DOMAINS } from '../data/portfolioData';

export function KnowledgeMapSection() {
  return (
    <section
      id="explore"
      className="border-b border-[#1E222A] bg-[#08090B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wide text-[#D4A853]">
              Engineering Knowledge Map
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              What I Explore
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#9297A1] lg:col-span-5">
            Five interconnected engineering domains spanning distributed
            architecture, low-level object design, computer science
            fundamentals, algorithmic problem solving, and backend systems.
          </p>
        </div>

        {/* Non-Interactive Structured Technical Matrix */}
        <div className="mt-14 border-t border-[#1E222A]">
          {TECHNICAL_DOMAINS.map((domain) => (
            <div
              key={domain.code}
              className="grid grid-cols-1 gap-6 border-b border-[#1E222A] py-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="flex items-start gap-4 lg:col-span-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[#2A303C] bg-[#101216] font-mono text-xs text-[#D4A853] tabular-nums">
                  {domain.code}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#F4F4F5]">
                    {domain.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9297A1]">
                    {domain.focus}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] text-[#656B76]">
                  Core Concepts
                </p>
                <div className="mt-2.5 grid grid-cols-1 border-t border-l border-[#1E222A] sm:grid-cols-2">
                  {domain.topics.map((topic, index) => (
                    <div
                      key={topic}
                      className="flex items-center justify-between border-r border-b border-[#1E222A] bg-[#101216]/60 px-3.5 py-2.5"
                    >
                      <span className="text-xs font-medium text-[#F4F4F5]">
                        {topic}
                      </span>
                      <span className="font-mono text-[10px] text-[#656B76] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3">
                <p className="font-mono text-[11px] text-[#656B76]">
                  Governing Question
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#9297A1]">
                  {domain.engineeringQuestion}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
