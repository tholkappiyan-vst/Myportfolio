import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
} from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  PUBLIC_REPOSITORIES,
  ProjectCaseStudy,
  PublicRepository,
} from '../data/portfolioData';

type RepoFilter = 'All' | PublicRepository['category'];

const REPO_FILTERS: RepoFilter[] = [
  'All',
  'Backend & Systems',
  'AI & ML',
  'Design & Writing',
  'Web & Utilities',
];

function ArchitectureDiagram({ project }: { project: ProjectCaseStudy }) {
  return (
    <div className="rounded-md border border-[#1E222A] bg-[#08090B] p-5">
      <div className="flex items-center justify-between border-b border-[#1E222A] pb-3">
        <span className="font-mono text-xs text-[#9297A1]">
          Component Data Flow
        </span>
        <span className="font-mono text-[11px] text-[#656B76]">
          {project.domain}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
        {project.diagramNodes.map((node, index) => {
          const edge = project.diagramEdges[index];
          return (
            <div key={node.id} className="flex flex-col md:flex-row md:items-center">
              <div className="flex-1 rounded border border-[#2A303C] bg-[#101216] p-3.5">
                <div className="font-mono text-[11px] text-[#D4A853] tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="mt-1 text-sm font-medium text-[#F4F4F5]">
                  {node.label}
                </div>
                <div className="mt-0.5 text-xs text-[#656B76]">{node.role}</div>
              </div>

              {edge && (
                <div className="flex items-center justify-center py-2 md:px-2 md:py-0 shrink-0">
                  <div className="flex flex-col items-center gap-0.5">
                    <ArrowRight className="h-3.5 w-3.5 rotate-90 text-[#D4A853]/80 md:rotate-0" />
                    <span className="font-mono text-[10px] text-[#656B76] whitespace-nowrap">
                      {edge.protocol}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string | null>('lotstar');
  const [repoFilter, setRepoFilter] = useState<RepoFilter>('All');

  const toggleProject = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const filteredRepos =
    repoFilter === 'All'
      ? PUBLIC_REPOSITORIES
      : PUBLIC_REPOSITORIES.filter((repo) => repo.category === repoFilter);

  return (
    <section
      id="projects"
      className="border-b border-[#1E222A] bg-[#08090B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wide text-[#D4A853]">
              Selected Engineering Case Studies
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
              Systems Built From First Principles.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#9297A1] lg:col-span-5">
            Flagship projects are documented around problem constraints,
            architectural boundaries, and deliberate engineering trade-offs,
            followed by the complete public GitHub repository index.
          </p>
        </div>

        {/* Flagship Expandable Case Studies */}
        <div className="mt-14 space-y-6">
          {PROJECTS.map((project, index) => {
            const isExpanded = expandedId === project.id;

            return (
              <article
                key={project.id}
                className="rounded-lg border border-[#1E222A] bg-[#101216] transition-colors duration-150 hover:border-[#2A303C]"
              >
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#656B76] tabular-nums">
                        <span className="text-[#D4A853]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#9297A1]">{project.domain}</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5]">
                        {project.name}
                      </h3>

                      <p className="mt-1.5 text-sm text-[#9297A1]">
                        {project.subtitle}
                      </p>

                      {/* Unboxed Technology Stack */}
                      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#9297A1]">
                        {project.technologies.map((tech, tIdx) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-2"
                          >
                            <span className="text-[#F4F4F5]/90">{tech}</span>
                            {tIdx < project.technologies.length - 1 && (
                              <span aria-hidden="true" className="text-[#2A303C]">
                                /
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md border border-[#D4A853]/40 bg-[#D4A853]/10 px-3.5 py-2 text-xs font-medium text-[#D4A853] transition-colors hover:border-[#D4A853] hover:bg-[#D4A853]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#2A303C] bg-[#08090B] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#D4A853]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#9297A1]" />
                      </a>

                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#2A303C] bg-[#14171D] px-4 py-2 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#D4A853]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] whitespace-nowrap"
                      >
                        <span>
                          {isExpanded
                            ? 'Collapse Architecture'
                            : 'Inspect Architecture'}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5 text-[#D4A853]" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5 text-[#9297A1]" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Problem & Approach Summary */}
                  <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#1E222A] pt-6 lg:grid-cols-2">
                    <div>
                      <h4 className="font-mono text-xs text-[#656B76]">
                        Problem Statement
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#9297A1]">
                        {project.problemStatement}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs text-[#656B76]">
                        Engineering Approach
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#9297A1]">
                        {project.engineeringApproach}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Expandable Technical Deep-Dive */}
                {isExpanded && (
                  <div className="border-t border-[#1E222A] bg-[#0C0E12] p-6 sm:p-8">
                    <div className="space-y-8">
                      <div>
                        <h4 className="font-mono text-xs text-[#D4A853]">
                          Architecture Overview
                        </h4>
                        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#F4F4F5]/90">
                          {project.architectureOverview}
                        </p>
                      </div>

                      <ArchitectureDiagram project={project} />

                      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                          <h4 className="font-mono text-xs text-[#656B76]">
                            Implementation Highlights
                          </h4>
                          <ul className="mt-3 space-y-2.5 border-t border-[#1E222A] pt-3">
                            {project.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9297A1]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D4A853]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="lg:col-span-7">
                          <h4 className="font-mono text-xs text-[#656B76]">
                            Important Technical Decisions
                          </h4>
                          <div className="mt-3 divide-y divide-[#1E222A] border-t border-b border-[#1E222A]">
                            {project.technicalDecisions.map((item) => (
                              <div key={item.decision} className="py-3.5">
                                <p className="text-sm font-medium text-[#F4F4F5]">
                                  {item.decision}
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-[#9297A1]">
                                  {item.rationale}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Complete Public GitHub Repository Index */}
        <div className="mt-20">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs tracking-wide text-[#D4A853]">
                Complete Public GitHub Index
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5]">
                All Public Repositories ({PUBLIC_REPOSITORIES.length})
              </h3>
            </div>

            <a
              href={`${PROFILE.githubUrl}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9297A1] transition-colors hover:text-[#D4A853] whitespace-nowrap"
            >
              <span>github.com/{PROFILE.githubHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter public GitHub repositories"
            className="mt-7 flex flex-wrap gap-1.5 border-b border-[#1E222A] pb-4"
          >
            {REPO_FILTERS.map((filter) => {
              const active = repoFilter === filter;
              const count =
                filter === 'All'
                  ? PUBLIC_REPOSITORIES.length
                  : PUBLIC_REPOSITORIES.filter((r) => r.category === filter)
                      .length;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRepoFilter(filter)}
                  className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] ${
                    active
                      ? 'border border-[#2A303C] bg-[#14171D] text-[#F4F4F5]'
                      : 'border border-transparent text-[#9297A1] hover:text-[#F4F4F5]'
                  }`}
                >
                  {filter} ({count})
                </button>
              );
            })}
          </div>

          <div className="mt-6 overflow-hidden rounded-lg border border-[#1E222A] bg-[#101216]">
            <div className="hidden grid-cols-12 border-b border-[#1E222A] bg-[#0C0E12] px-6 py-3 font-mono text-[11px] text-[#656B76] md:grid">
              <div className="col-span-3">Repository</div>
              <div className="col-span-2">Stack</div>
              <div className="col-span-5">Summary</div>
              <div className="col-span-2 text-right">Links</div>
            </div>

            <div className="divide-y divide-[#1E222A]">
              {filteredRepos.map((repo) => (
                <div
                  key={repo.name}
                  className="grid grid-cols-1 gap-3 px-6 py-4 transition-colors hover:bg-[#14171D]/70 md:grid-cols-12 md:items-center md:gap-4"
                >
                  <div className="md:col-span-3 min-w-0">
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block truncate font-mono text-sm font-medium text-[#F4F4F5] transition-colors hover:text-[#D4A853]"
                    >
                      {repo.name}
                    </a>
                    <div className="mt-0.5 font-mono text-[11px] text-[#656B76]">
                      {repo.category}
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <span className="font-mono text-xs text-[#9297A1]">
                      {repo.language}
                    </span>
                  </div>

                  <div className="md:col-span-5">
                    <p className="text-xs leading-relaxed text-[#9297A1]">
                      {repo.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 md:col-span-2 md:justify-end">
                    {repo.liveUrl && (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[#D4A853] transition-colors hover:text-[#F4F4F5] whitespace-nowrap"
                      >
                        <span>Live</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#9297A1] transition-colors hover:text-[#F4F4F5] whitespace-nowrap"
                    >
                      <span>Repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
