import { ArrowRight, ExternalLink, Globe, Monitor, RefreshCw, Smartphone } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ArtworkCard } from '../components/ArtworkCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LightboxModal } from '../components/LightboxModal';
import { PortfolioDoc } from '../lib/firestoreApi';
import { buildContactPath } from '../utils/router';
import {
  PORTFOLIO_CATEGORIES,
  PortfolioCategory,
  PortfolioProject,
  STUDIO_INFO,
} from '../utils/studioData';

interface PortfolioPageProps {
  livePortfolio: PortfolioDoc[];
  onNavigate: (href: string) => void;
}

type PortfolioDisplayItem = PortfolioProject & { isConcept: boolean };

const VALID_CATEGORIES = new Set<string>(PORTFOLIO_CATEGORIES.filter((c) => c !== 'All'));

export function PortfolioPage({ livePortfolio, onNavigate }: PortfolioPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [activeProject, setActiveProject] = useState<PortfolioDisplayItem | null>(null);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [reloadKey, setReloadKey] = useState(0);

  const uploadedProjects: PortfolioDisplayItem[] = useMemo(
    () =>
      livePortfolio.map((item, idx) => ({
        id: item.id,
        title: item.title,
        client: item.client?.trim() || 'AS Creative Hub',
        category: (VALID_CATEGORIES.has(item.category)
          ? item.category
          : 'Branding') as Exclude<PortfolioCategory, 'All'>,
        year: item.year || '2026',
        role: item.role?.trim() || item.category,
        summary: item.summary,
        challenge: item.challenge?.trim() || item.summary,
        deliverables: [item.role?.trim() || item.category, 'Published studio portfolio work'],
        imageUrl: item.imageUrl,
        beforeImageUrl: item.beforeImageUrl,
        videoUrl: item.videoUrl,
        imageAlt: `${item.title} — ${item.category}`,
        accent: idx % 2 === 0 ? 'gold' : 'coral',
        isConcept: false,
      })),
    [livePortfolio],
  );

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return uploadedProjects;
    return uploadedProjects.filter((p) => p.category === selectedCategory);
  }, [uploadedProjects, selectedCategory]);

  const handleStartSimilar = (categoryLabel: string) => {
    setActiveProject(null);
    onNavigate(buildContactPath(categoryLabel));
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Portfolio' }]}
        onNavigate={onNavigate}
      />

      <header className="flex flex-col gap-6 border-b border-emerald-line pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-cyan uppercase">
            Official Live Portfolio
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.04] tracking-tight text-pearl">
            AS Creative Hub Portfolio
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist md:text-base">
            Explore our official live portfolio directly below—showcasing real graphic design,
            album design, branding, posters, social media creatives, photo editing, video &amp;
            reels, and website projects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={STUDIO_INFO.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-cyan px-6 text-sm font-semibold text-[#030d0c] transition-colors hover:bg-cyan-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
          >
            Open Live Portfolio
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-emerald-line px-5 text-sm font-medium text-pearl transition-colors hover:border-violet-soft hover:text-violet-soft"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Live Embedded Official Portfolio */}
      <section aria-label="Live AS Creative Hub portfolio preview" className="mt-10">
        <div className="overflow-hidden rounded-3xl border border-cyan/30 bg-[#050809] shadow-[0_32px_90px_rgba(0,0,0,0.55)]">
          {/* Browser toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-line bg-[#041210] px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <Globe className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
              <span className="truncate font-mono text-xs text-pearl/90 sm:text-sm">
                endearing-taffy-4ed012.netlify.app
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div
                role="group"
                aria-label="Preview viewport width"
                className="hidden items-center rounded-lg border border-emerald-line bg-emerald-deep p-0.5 sm:inline-flex"
              >
                <button
                  type="button"
                  onClick={() => setPreviewMode('desktop')}
                  aria-pressed={previewMode === 'desktop'}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    previewMode === 'desktop'
                      ? 'bg-cyan text-[#030d0c]'
                      : 'text-mist hover:text-pearl'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('mobile')}
                  aria-pressed={previewMode === 'mobile'}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    previewMode === 'mobile'
                      ? 'bg-cyan text-[#030d0c]'
                      : 'text-mist hover:text-pearl'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  Mobile
                </button>
              </div>

              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                aria-label="Reload portfolio preview"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-emerald-line bg-emerald-deep px-3 text-xs font-medium text-mist transition-colors hover:border-cyan/60 hover:text-cyan"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Reload</span>
              </button>

              <a
                href={STUDIO_INFO.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-cyan/40 bg-cyan/10 px-3 text-xs font-semibold text-cyan transition-colors hover:bg-cyan hover:text-[#030d0c]"
              >
                Open Tab
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Interactive live iframe */}
          <div className="flex justify-center bg-[#06090b]">
            <iframe
              key={reloadKey}
              src={STUDIO_INFO.portfolioUrl}
              title="AS Creative Hub Official Live Portfolio"
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
              className={`block border-0 bg-[#0a0b0d] transition-all duration-300 ${
                previewMode === 'mobile'
                  ? 'h-[74vh] min-h-[580px] max-h-[840px] w-full max-w-[400px] border-x border-emerald-line'
                  : 'h-[78vh] min-h-[560px] max-h-[860px] w-full'
              }`}
            />
          </div>
        </div>

        <p className="mt-3 text-center text-xs text-mist">
          Tip: Browse interactively inside the frame above, or{' '}
          <a
            href={STUDIO_INFO.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-cyan underline underline-offset-4 hover:text-cyan-soft"
          >
            open the live portfolio in a full tab
          </a>
          .
        </p>
      </section>

      {/* Optional uploaded works from Firestore if published */}
      {uploadedProjects.length > 0 && (
        <section className="mt-16 border-t border-emerald-line pt-12">
          <h2 className="font-display text-2xl font-bold text-pearl md:text-3xl">
            Additional Published Works
          </h2>
          <p className="mt-2 text-sm text-mist">
            Recent works uploaded directly from the studio library.
          </p>

          <div
            role="tablist"
            aria-label="Filter uploaded works by category"
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] rounded-lg px-3.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cyan sm:text-sm ${
                    active
                      ? 'bg-cyan text-[#030d0c] font-semibold'
                      : 'border border-emerald-line text-mist hover:border-cyan/60 hover:text-pearl'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveProject(project)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-emerald-line bg-emerald-deep text-left transition-all duration-300 hover:-translate-y-1 hover:border-cyan/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
              >
                <div className="relative w-full overflow-hidden bg-emerald-void">
                  <ArtworkCard
                    project={project}
                    className="w-full"
                    imageClassName="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-cyan">
                    {project.category} · {project.year}
                  </p>
                  <h3 className="font-display mt-1 text-lg font-semibold leading-snug text-pearl transition-colors group-hover:text-cyan">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-mist">{project.summary}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      <LightboxModal
        project={activeProject}
        projects={filtered}
        onClose={() => setActiveProject(null)}
        onSelectProject={(proj) => {
          const match = filtered.find((f) => f.id === proj.id);
          if (match) setActiveProject(match);
        }}
        onStartSimilar={handleStartSimilar}
      />
    </div>
  );
}
