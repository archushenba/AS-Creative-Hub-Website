import { ArrowUpRight, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ServiceDoc } from '../lib/firestoreApi';
import { SERVICE_CATEGORIES, ServiceCategory, ServiceItem, SERVICES } from '../utils/studioData';
import { filterServices } from '../utils/studioLogic';

interface ServicesSectionProps {
  serviceOverrides?: ServiceDoc[];
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ serviceOverrides = [], onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const allServices = useMemo<ServiceItem[]>(() => {
    if (serviceOverrides.length === 0) return SERVICES;
    const validCategories = new Set<string>(SERVICE_CATEGORIES.filter((c) => c !== 'All'));
    const mapped = serviceOverrides
      .map((item) => ({
        id: item.id,
        number: item.number || '01',
        title: item.title,
        category: (validCategories.has(item.category)
          ? item.category
          : 'Design & Identity') as Exclude<ServiceCategory, 'All'>,
        summary: item.summary,
        deliverables: item.deliverables,
        startingPrice: item.startingPrice,
      }))
      .sort((a, b) => a.number.localeCompare(b.number));
    return mapped.length > 0 ? mapped : SERVICES;
  }, [serviceOverrides]);

  const filteredServices = useMemo(() => {
    const byCat = filterServices(allServices, activeCategory);
    const q = searchQuery.trim().toLowerCase();
    if (!q) return byCat;
    return byCat.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.deliverables.toLowerCase().includes(q),
    );
  }, [allServices, activeCategory, searchQuery]);

  return (
    <section id="services" className="border-b border-hairline bg-obsidian py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-gold">Our Capabilities</p>
            <h2
              className="font-display mt-2 text-balance font-bold tracking-[-0.025em] text-ivory"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              16+ creative digital services built under one roof
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              From identity systems and commercial visuals to responsive websites and creative
              mentorship—choose a single deliverable or combine services for a full launch.
            </p>
          </div>

          <p className="shrink-0 text-sm tabular-nums text-muted">
            Showing {filteredServices.length} of {allServices.length} services
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-b border-hairline pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-2"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count = filterServices(allServices, category).length;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    isActive
                      ? 'bg-gold text-[#070709]'
                      : 'bg-charcoal text-muted hover:bg-surface hover:text-ivory'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`tabular-nums text-xs ${
                      isActive ? 'text-[#070709]/70' : 'text-muted/70'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="services-search" className="sr-only">
              Search services
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="services-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search logo, video, web..."
              className="min-h-[40px] w-full rounded-md border border-hairline bg-charcoal pl-10 pr-9 text-sm text-ivory placeholder:text-muted/60 focus:border-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear service search"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-ivory"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="mt-10 rounded-xl border border-hairline bg-charcoal p-8 text-center">
            <p className="font-display text-lg font-semibold text-ivory">
              No services matched “{searchQuery}”
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-md bg-gold px-4 py-2 text-sm font-semibold text-[#070709]"
            >
              Show all services
            </button>
          </div>
        ) : (
          <div
            data-testid="services-grid"
            className="mt-10 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-xl border border-hairline bg-charcoal p-6 transition-colors duration-200 hover:border-gold/40 hover:bg-surface"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-muted">
                    <span className="font-display tabular-nums text-sm font-semibold text-coral">
                      {service.number}.
                    </span>
                    <span>{service.category}</span>
                  </div>

                  <h3 className="font-display mt-4 text-lg font-semibold leading-snug text-ivory">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.summary}</p>
                </div>

                <div className="mt-6 border-t border-hairline pt-4">
                  <p className="text-xs text-muted/85">{service.deliverables}</p>
                  {service.startingPrice && (
                    <p className="mt-1.5 text-xs font-medium text-gold">{service.startingPrice}</p>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    aria-label={`Inquire about ${service.title}`}
                    className="mt-3 inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap text-sm font-medium text-gold transition-colors duration-200 hover:text-coral-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    Request service
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
