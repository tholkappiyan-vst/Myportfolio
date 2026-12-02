import { ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import { BLOG_REPOSITORY, YOUTUBE_CHANNEL } from '../data/portfolioData';

export function WritingSection() {
  return (
    <section
      id="writings"
      className="border-b border-[#1E222A] bg-[#08090B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wide text-[#D4A853]">
              Engineering Notebook, Publication &amp; Video Teaching
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              Thinking in Systems.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#9297A1] lg:col-span-5">
            Technical writing and video walkthroughs sharing practical software
            design—through my open-source blog repository and YouTube channel.
          </p>
        </div>

        <div className="mt-14 space-y-8">
          {/* 01 · Dedicated Blog Repository */}
          <article className="rounded-lg border border-[#1E222A] bg-[#101216]">
            <div className="p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#656B76]">
                    <span className="text-[#D4A853]">01 · Blog Repository</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#9297A1]">
                      tholkappiyan-vst/{BLOG_REPOSITORY.name}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5]">
                    {BLOG_REPOSITORY.title}
                  </h3>

                  <p className="mt-1.5 text-sm text-[#9297A1]">
                    {BLOG_REPOSITORY.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#9297A1]">
                    {BLOG_REPOSITORY.stack.map((tech, idx) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-2"
                      >
                        <span className="text-[#F4F4F5]/90">{tech}</span>
                        {idx < BLOG_REPOSITORY.stack.length - 1 && (
                          <span aria-hidden="true" className="text-[#2A303C]">
                            /
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={BLOG_REPOSITORY.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D4A853]/40 bg-[#D4A853]/10 px-4 py-2 text-xs font-medium text-[#D4A853] transition-colors hover:border-[#D4A853] hover:bg-[#D4A853]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap"
                  >
                    <span>Visit Live Blog</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={BLOG_REPOSITORY.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#2A303C] bg-[#08090B] px-4 py-2 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#D4A853]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap"
                  >
                    <span>Open Blog Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#9297A1]" />
                  </a>
                </div>
              </div>

              <p className="mt-6 max-w-4xl border-t border-[#1E222A] pt-6 text-sm leading-relaxed text-[#9297A1]">
                {BLOG_REPOSITORY.description}
              </p>
            </div>
          </article>

          {/* 02 · YouTube Channel (@writecodereadcode) */}
          <article className="rounded-lg border border-[#1E222A] bg-[#101216]">
            <div className="p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#656B76]">
                    <span className="text-[#D4A853]">02 · YouTube Channel</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#9297A1]">
                      {YOUTUBE_CHANNEL.handle}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5]">
                    {YOUTUBE_CHANNEL.name}
                  </h3>

                  <p className="mt-1.5 text-sm text-[#9297A1]">
                    {YOUTUBE_CHANNEL.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#9297A1]">
                    {['LLD', 'OOP', 'DSA', 'Video Walkthroughs'].map(
                      (item, idx, arr) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-2"
                        >
                          <span className="text-[#F4F4F5]/90">{item}</span>
                          {idx < arr.length - 1 && (
                            <span aria-hidden="true" className="text-[#2A303C]">
                              /
                            </span>
                          )}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={YOUTUBE_CHANNEL.channelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D4A853]/40 bg-[#D4A853]/10 px-4 py-2 text-xs font-medium text-[#D4A853] transition-colors hover:border-[#D4A853] hover:bg-[#D4A853]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>Watch on YouTube</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <p className="mt-6 max-w-4xl border-t border-[#1E222A] pt-6 text-sm leading-relaxed text-[#9297A1]">
                {YOUTUBE_CHANNEL.description}
              </p>

              <div className="mt-8 grid grid-cols-1 border-t border-l border-[#1E222A] md:grid-cols-3">
                {YOUTUBE_CHANNEL.tracks.map((track) => (
                  <div
                    key={track.code}
                    className="border-r border-b border-[#1E222A] bg-[#08090B]/50 p-5"
                  >
                    <div className="font-mono text-xs text-[#D4A853]">
                      {track.code}
                    </div>
                    <h4 className="mt-2 font-display text-base font-semibold text-[#F4F4F5]">
                      {track.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#9297A1]">
                      {track.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
