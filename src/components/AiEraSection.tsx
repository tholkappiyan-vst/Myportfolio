import { AI_ERA_PILLARS } from '../data/portfolioData';

export function AiEraSection() {
  return (
    <section
      id="ai-era"
      className="relative overflow-hidden border-b border-[#1E222A] bg-[#08090B] py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="arch-grid-fine pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4A853]/40 to-transparent"
      />

      <div className="relative mx-auto max-w-[1200px] px-6">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-wide text-[#D4A853]">
            Engineering Thesis in the AI Era
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[#F4F4F5] sm:text-5xl">
            Code Is Becoming Cheaper. Engineering Thinking Isn&apos;t.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#9297A1] sm:text-lg">
            AI can generate code, but engineering requires understanding
            constraints, evaluating trade-offs, designing reliable systems, and
            making decisions that hold up in the real world.
          </p>
        </div>

        {/* Non-Interactive 4-Pillar Engineering Specification */}
        <div className="mt-14 grid grid-cols-1 border-t border-l border-[#1E222A] md:grid-cols-2">
          {AI_ERA_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="flex flex-col justify-between border-r border-b border-[#1E222A] bg-[#101216]/75 p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#D4A853] tabular-nums">
                    {pillar.index}
                  </span>
                  <span className="font-mono text-[11px] text-[#656B76]">
                    Syntax vs. Systems
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#F4F4F5]">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#9297A1]">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#1E222A] pt-5 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] text-[#656B76]">
                    Code Generation Alone
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#9297A1]">
                    {pillar.contrastGeneration}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] text-[#D4A853]">
                    Real-World Engineering
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#F4F4F5]">
                    {pillar.engineeringReality}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
