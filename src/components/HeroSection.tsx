import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { ArchitectureCanvas } from './ArchitectureCanvas';
import { PortraitFade } from './PortraitFade';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onViewProjects: () => void;
  onExploreThinking: () => void;
  onOpenResume: () => void;
}

export function HeroSection({
  onViewProjects,
  onExploreThinking,
  onOpenResume,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#1E222A] bg-[#08090B]"
    >
      {/* Subtle architectural grid + ambient warm brass top illumination */}
      <div
        aria-hidden="true"
        className="arch-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_65%_50%_at_50%_0%,rgba(212,168,83,0.08),transparent)]"
      />
      <ArchitectureCanvas />

      <div className="relative mx-auto max-w-[1200px] px-6 py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Primary Typography & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs tracking-wide text-[#9297A1]">
              {PROFILE.roles.join(' · ')}
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.6rem,5vw,4.35rem)] font-semibold leading-[1.06] tracking-tight text-[#F4F4F5]">
              Engineering Beyond Code.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#9297A1]">
              I build backend systems, explore software architecture, and solve
              problems through engineering fundamentals.
            </p>

            <p className="mt-4 font-mono text-xs tracking-wide text-[#D4A853]">
              Think in systems. Design with purpose. Build for scale.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onViewProjects}
                className="inline-flex items-center gap-2 rounded-md bg-[#F4F4F5] px-5 py-2.5 text-sm font-medium text-[#08090B] transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onExploreThinking}
                className="inline-flex items-center gap-2 rounded-md border border-[#2A303C] bg-[#101216] px-5 py-2.5 text-sm font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-[#D4A853]/60 hover:bg-[#14171D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap shrink-0"
              >
                <span>Explore My Thinking</span>
                <ArrowDownRight className="h-4 w-4 text-[#9297A1]" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Fixed Portrait with Gold Accent & Transparent Fade to Dark */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <PortraitFade
              src="/assets/aistudio/Passport-white_backgroud_4b7e4f99.png"
              alt="Tholkappiyan portrait"
            />
          </motion.div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#1E222A] pt-6 text-sm text-[#9297A1]">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <span aria-hidden="true" className="text-[#2A303C]">
            /
          </span>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <span aria-hidden="true" className="text-[#2A303C]">
            /
          </span>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#D4A853] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume Download</span>
          </button>
        </div>
      </div>
    </section>
  );
}
