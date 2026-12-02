import { motion } from 'motion/react';
import { PHILOSOPHY_PRINCIPLES } from '../data/portfolioData';

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="border-b border-[#1E222A] bg-[#08090B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wide text-[#D4A853]">
              Engineering Philosophy
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              Beyond Writing Code.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#9297A1] lg:col-span-5">
            In the AI era, writing syntax is abundant. Understanding constraints,
            designing clean boundaries, and reasoning from first principles is
            what separates durable engineering from fragile output.
          </p>
        </div>

        {/* Architectural Specification Grid (hairline divided, no nested cards) */}
        <div className="mt-14 border-t border-[#1E222A]">
          {PHILOSOPHY_PRINCIPLES.map((principle, idx) => (
            <motion.article
              key={principle.index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="grid grid-cols-1 gap-6 border-b border-[#1E222A] py-9 lg:grid-cols-12 lg:gap-10"
            >
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="font-mono text-sm font-medium text-[#D4A853] tabular-nums">
                  {principle.index}
                </span>
                <h3 className="font-display text-xl font-semibold tracking-tight text-[#F4F4F5]">
                  {principle.title}
                </h3>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm leading-relaxed text-[#F4F4F5]/90">
                  {principle.summary}
                </p>
              </div>

              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] text-[#656B76]">
                  In Practice
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9297A1]">
                  {principle.practice}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
