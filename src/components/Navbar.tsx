import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
}

export function Navbar({ onNavigateSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1E222A] bg-[#08090B]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <button
          type="button"
          onClick={() => handleLinkClick('top')}
          className="text-left font-display text-base font-semibold tracking-tight text-[#F4F4F5] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap shrink-0"
        >
          Tholkappiyan
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm text-[#9297A1]"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('philosophy')}
            className="relative py-1 transition-colors duration-150 hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap shrink-0"
          >
            Philosophy
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('explore')}
            className="relative py-1 transition-colors duration-150 hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap shrink-0"
          >
            Explore
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('projects')}
            className="relative py-1 transition-colors duration-150 hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap shrink-0"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('writings')}
            className="relative py-1 transition-colors duration-150 hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap shrink-0"
          >
            Writings
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('journey')}
            className="relative py-1 transition-colors duration-150 hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap shrink-0"
          >
            Journey
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-md border border-[#2A303C] bg-[#101216] px-4 py-2 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-[#D4A853]/60 hover:bg-[#14171D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap shrink-0"
          >
            Get in Touch
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#1E222A] bg-[#101216] text-[#F4F4F5] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#1E222A] bg-[#08090B] px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleLinkClick('philosophy')}
              className="w-full py-2.5 text-left text-sm text-[#9297A1] transition-colors hover:text-[#F4F4F5]"
            >
              Philosophy
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('explore')}
              className="w-full py-2.5 text-left text-sm text-[#9297A1] transition-colors hover:text-[#F4F4F5]"
            >
              Explore
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('projects')}
              className="w-full py-2.5 text-left text-sm text-[#9297A1] transition-colors hover:text-[#F4F4F5]"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('writings')}
              className="w-full py-2.5 text-left text-sm text-[#9297A1] transition-colors hover:text-[#F4F4F5]"
            >
              Writings
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('journey')}
              className="w-full py-2.5 text-left text-sm text-[#9297A1] transition-colors hover:text-[#F4F4F5]"
            >
              Journey
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-2 w-full rounded-md border border-[#2A303C] bg-[#101216] px-4 py-2.5 text-center text-sm font-medium text-[#F4F4F5]"
            >
              Get in Touch
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
