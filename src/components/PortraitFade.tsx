interface PortraitFadeProps {
  src: string;
  alt: string;
}

export function PortraitFade({ src, alt }: PortraitFadeProps) {
  return (
    <div className="relative mx-auto w-full max-w-[340px] select-none">
      {/* Warm gold/brass subtle ambient backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_50%_42%,rgba(212,168,83,0.18),rgba(212,168,83,0.04)_48%,transparent_72%)]"
      />

      {/* Thin architectural gold hairline framing */}
      <div className="relative overflow-hidden rounded-lg border border-[#D4A853]/35 bg-[#08090B]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#D4A853]/80 to-transparent"
        />

        <div className="relative aspect-[4/5] w-full overflow-hidden bg-white">
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />

          {/* Subtle bottom fade into the dark canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#08090B] via-[#08090B]/55 to-transparent"
          />
        </div>
      </div>
    </div>
  );
}
