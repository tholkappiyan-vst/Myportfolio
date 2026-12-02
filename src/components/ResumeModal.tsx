import { useEffect } from 'react';
import { ArrowUpRight, Download, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#2A303C] bg-[#101216]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E222A] px-6 py-4">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-lg font-semibold text-[#F4F4F5]"
            >
              Resume — {PROFILE.name}
            </h2>
            <p className="font-mono text-xs text-[#656B76]">
              {PROFILE.email}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#2A303C] bg-[#08090B] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#D4A853]/60 whitespace-nowrap"
            >
              <span>Open PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#9297A1]" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download="Tholkappiyan_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#F4F4F5] px-3.5 py-2 text-xs font-medium text-[#08090B] transition-colors hover:bg-white whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume dialog"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#1E222A] text-[#9297A1] transition-colors hover:text-[#F4F4F5]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden bg-[#08090B]">
          <iframe
            src={PROFILE.resumeUrl}
            title="Tholkappiyan Resume PDF"
            className="h-[74vh] w-full border-0 bg-[#08090B]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1E222A] bg-[#101216] px-6 py-3 text-xs text-[#9297A1]">
          <span>
            If the PDF preview does not render inline on your device, download
            or open the file directly.
          </span>
          <a
            href={PROFILE.resumeUrl}
            download="Tholkappiyan_Resume.pdf"
            className="font-mono text-[#D4A853] hover:underline whitespace-nowrap"
          >
            Download Tholkappiyan_Resume.pdf
          </a>
        </div>
      </div>
    </div>
  );
}
