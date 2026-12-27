import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PortfolioDoc } from '../lib/firestoreApi';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../utils/studioData';
import { filterPortfolio } from '../utils/studioLogic';
import { ArtworkCard } from './ArtworkCard';

interface PortfolioSectionProps {
  portfolioOverrides?: PortfolioDoc[];
  onOpenProject: (project: PortfolioProject, visibleList: PortfolioProject[]) => void;
}

export function PortfolioSection({ portfolioOverrides = [], onOpenProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');

  const allProjects = useMemo<PortfolioProject[]>(() => {
    if (portfolioOverrides.length === 0) return PORTFOLIO_PROJECTS;
    const validCategories = new Set<string>(PORTFOLIO_CATEGORIES.filter((c) => c !== 'All'));
    const extraProjects: PortfolioProject[] = portfolioOverrides.map((doc, idx) => ({
      id: doc.id,
      title: doc.title,
      client: doc.client || 'AS Creative Hub',
      category: (validCategories.has(doc.category)
        ? doc.category
        : 'Branding') as Exclude<PortfolioCategory, 'All'>,
      year: doc.year || String(new Date().getFullYear()),
      role: doc.role || doc.category,
      summary: doc.summary,
      challenge: doc.challenge || doc.summary,
      deliverables: [doc.role || 'Creative production deliverables'],
      imageUrl: doc.imageUrl || undefined,
      beforeImageUrl: doc.beforeImageUrl || undefined,
      videoUrl: doc.videoUrl || undefined,
      imageAlt: `${doc.title} showcase artwork`,
      accent: idx % 2 === 0 ? 'gold' : 'coral',
    }));

    const existingIds = new Set(extraProjects.map((p) => p.id));
    return [...extraProjects, ...PORTFOLIO_PROJECTS.filter((p) => !existingIds.has(p.id))];
  }, [portfolioOverrides]);

  const visibleProjects = filterPortfolio(allProjects, activeCategory);

  return (
    <section id="portfolio" className="border-b border-hairline bg-charcoal py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-coral">Selected Work</p>
            <h2
              className="font-display mt-2 text-balance font-bold tracking-[-0.025em] text-ivory"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Portfolio showcase &amp; project gallery
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Explore featured brand identities, web interfaces, 3D visuals, photography,
              editorial print work, and creative learning systems. Select any project for full
              details or before-and-after comparison.
            </p>
          </div>
          <p className="shrink-0 text-sm tabular-nums text-muted">
            {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter portfolio projects by discipline"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-hairline pb-4"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  isActive
                    ? 'bg-coral text-[#070709]'
                    : 'bg-obsidian text-muted hover:bg-surface hover:text-ivory'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div
          data-testid="portfolio-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleProjects.map((project, index) => {
            const isWideFeatured =
              activeCategory === 'All' && project.featured && index === 0;
            const isWideLastRow =
              activeCategory === 'All' && project.id === 'form-monograph-print';

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project, visibleProjects)}
                aria-label={`View project details for ${project.title}`}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-obsidian text-left transition-colors duration-200 hover:border-gold/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  isWideFeatured || isWideLastRow ? 'md:col-span-2' : ''
                }`}
              >
                <div className="relative h-60 w-full overflow-hidden sm:h-64 lg:h-72">
                  <ArtworkCard
                    project={project}
                    className="h-full w-full"
                    imageClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />
                  <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 bg-[#070709]/70 text-ivory transition-colors duration-200 group-hover:border-gold group-hover:bg-gold group-hover:text-[#070709]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs text-muted">
                      <span className={project.accent === 'gold' ? 'text-gold' : 'text-coral'}>
                        {project.category}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">{project.year}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{project.client}</span>
                    </p>
                    <h3 className="font-display mt-2.5 text-xl font-semibold tracking-tight text-ivory transition-colors group-hover:text-gold">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                      {project.summary}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-hairline pt-3 text-xs text-muted/85">
                    {project.role}
                    {project.beforeImageUrl ? ' · Before/After' : ''}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
