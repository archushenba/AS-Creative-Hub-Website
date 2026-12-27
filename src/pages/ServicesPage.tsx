import { ArrowRight, Maximize2, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisciplineVisual } from '../components/DisciplineVisual';
import { ServiceClientFormCta } from '../components/OfficialFormsPanel';
import { ServiceDoc } from '../lib/firestoreApi';
import { buildServicePath } from '../utils/router';
import { getServiceDetail } from '../utils/serviceDetails';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  SERVICES_OVERVIEW_POSTER,
  ServiceCategory,
} from '../utils/studioData';

interface ServicesPageProps {
  liveServices: ServiceDoc[];
  onNavigate: (href: string) => void;
}

export function ServicesPage({ liveServices, onNavigate }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [posterOpen, setPosterOpen] = useState(false);

  useEffect(() => {
    if (!posterOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPosterOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [posterOpen]);

  const liveMap = useMemo(
    () => new Map(liveServices.map((s) => [s.id, s])),
    [liveServices],
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((service) => {
      if (selectedCategory !== 'All' && service.category !== selectedCategory) return false;
      if (!q) return true;
      const detail = getServiceDetail(service);
      const haystack = [
        service.number,
        service.title,
        service.category,
        service.summary,
        service.deliverables,
        detail.idealFor,
        ...detail.deliverableList,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        onNavigate={onNavigate}
      />

      <header className="grid grid-cols-1 items-center gap-10 border-b border-emerald-line pb-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.2em] text-violet-soft uppercase">
            Digital Services · Kovilpatti, Tamil Nadu
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.04] tracking-tight text-pearl">
            16 Creative Digital Services
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist md:text-base">
            AS Creative Hub delivers graphic design, branding, website development, video editing,
            social media design, and AI solutions from Kovilpatti, Tamil Nadu for local businesses
            and remote clients. Select any service below to explore its full deliverables and
            project inquiry details.
          </p>
        </div>

        <div className="lg:col-span-5">
          <button
            type="button"
            onClick={() => setPosterOpen(true)}
            aria-label="View full AS Creative Hub Our Services overview poster"
            className="group mx-auto block w-full max-w-[390px] overflow-hidden rounded-3xl border border-violet-soft/25 bg-[#050708] shadow-[0_24px_70px_rgba(0,0,0,0.5)] transition-colors hover:border-violet-soft/60 focus-visible:outline-2 focus-visible:outline-cyan lg:ml-auto lg:mr-0"
          >
            <img
              src={SERVICES_OVERVIEW_POSTER}
              alt="AS Creative Hub Digital Services overview poster covering graphic design, web development, video editing, and branding in Kovilpatti, Tamil Nadu"
              loading="eager"
              className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            />
            <span className="flex w-full items-center justify-center gap-1.5 border-t border-white/10 bg-[#04100f] py-2.5 text-xs font-medium text-mist transition-colors group-hover:text-violet-soft">
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Tap to view full-screen poster
            </span>
          </button>
        </div>
      </header>

      <section aria-label="Client service requirements form" className="mt-10">
        <ServiceClientFormCta />
      </section>

      {/* Filters & Search */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter services by category"
          className="flex flex-wrap items-center gap-2"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-lg px-3.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cyan sm:text-sm ${
                  active
                    ? 'bg-violet text-pearl font-semibold'
                    : 'border border-emerald-line text-mist hover:border-violet-soft/60 hover:text-pearl'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mist"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search services..."
            aria-label="Search services"
            className="min-h-[42px] w-full rounded-lg border border-emerald-line bg-emerald-deep pl-10 pr-9 text-sm text-pearl placeholder:text-mist/60 focus:border-violet-soft focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear service search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-mist hover:text-pearl"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <p className="mt-6 text-xs text-mist">
        Showing <span className="tabular-nums font-medium text-pearl">{filtered.length}</span> of{' '}
        <span className="tabular-nums">{SERVICES.length}</span> official services
      </p>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-emerald-line bg-emerald-deep/70 p-12 text-center">
          <p className="font-display text-xl font-semibold text-pearl">No matching services found</p>
          <p className="mt-2 text-sm text-mist">
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-5 inline-flex min-h-[42px] items-center rounded-lg bg-violet px-5 text-sm font-semibold text-pearl hover:bg-violet-soft hover:text-[#030d0c]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-6 columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
          {filtered.map((service) => {
            const detail = getServiceDetail(service);
            const override = liveMap.get(service.id);
            const path = buildServicePath(service.id);

            return (
              <a
                key={service.id}
                href={path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(path);
                }}
                className="group mb-6 flex break-inside-avoid flex-col overflow-hidden rounded-2xl border border-emerald-line bg-emerald-deep transition-all duration-300 hover:-translate-y-1 hover:border-violet-soft/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
              >
                <DisciplineVisual
                  imageUrl={detail.imageUrl}
                  imageAlt={detail.imageAlt}
                  motif={detail.motif}
                  palette={detail.palette}
                  fit="natural"
                  className="w-full border-b border-emerald-line/60"
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex-1">
                    <p className="font-mono text-[11px] font-medium tracking-wide text-violet-soft">
                      {service.number} · {service.category}
                    </p>
                    <h2 className="font-display mt-1.5 text-lg font-semibold leading-snug text-pearl transition-colors group-hover:text-violet-soft">
                      {override?.title || service.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-mist">
                      {override?.summary || service.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-emerald-line/80 pt-4 text-xs text-mist">
                    <span className="truncate pr-2">
                      {override?.startingPrice || 'Project quote'}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-violet-soft">
                      Details
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      )}

      <section className="mt-16 rounded-2xl border border-emerald-line bg-emerald-surface/35 p-6 md:p-8">
        <h2 className="font-display text-xl font-bold text-pearl">
          Explore More From AS Creative Hub
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-mist">
          Want to learn these skills yourself, view our creative work, or discuss a project in
          Kovilpatti, Tamil Nadu or online?
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="/courses"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/courses');
            }}
            className="inline-flex min-h-[42px] items-center rounded-xl bg-cyan px-4 text-sm font-semibold text-[#030d0c] hover:bg-cyan-soft"
          >
            Browse 15 Professional Courses
          </a>
          <a
            href="/portfolio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/portfolio');
            }}
            className="inline-flex min-h-[42px] items-center rounded-xl border border-emerald-line bg-emerald-deep px-4 text-sm font-medium text-pearl hover:border-cyan/60 hover:text-cyan"
          >
            View Portfolio Showcase
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="inline-flex min-h-[42px] items-center rounded-xl border border-emerald-line bg-emerald-deep px-4 text-sm font-medium text-pearl hover:border-violet-soft/60 hover:text-violet-soft"
          >
            Contact Our Team
          </a>
        </div>
      </section>

      {posterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="AS Creative Hub Our Services full-screen poster"
          onClick={() => setPosterOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-3 backdrop-blur-sm md:p-8"
        >
          <button
            type="button"
            onClick={() => setPosterOpen(false)}
            aria-label="Close full-screen poster view"
            className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-[#050708]/90 text-pearl transition-colors hover:border-violet-soft hover:text-violet-soft"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <img
            src={SERVICES_OVERVIEW_POSTER}
            alt="AS Creative Hub Digital Services overview poster covering graphic design, web development, video editing, and branding in Kovilpatti, Tamil Nadu"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] max-w-[96vw] rounded-2xl border border-white/15 bg-[#050708] object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
