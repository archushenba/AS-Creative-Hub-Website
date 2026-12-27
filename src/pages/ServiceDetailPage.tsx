import { ArrowLeft, ArrowRight, CheckCircle2, Maximize2, Send, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DisciplineVisual } from '../components/DisciplineVisual';
import { PortfolioDoc, ServiceDoc } from '../lib/firestoreApi';
import { buildContactPath, buildCoursePath, buildServicePath } from '../utils/router';
import { getRelatedCoursesForService, getServiceSeo } from '../utils/seoCatalog';
import { findServiceBySlug, getServiceDetail } from '../utils/serviceDetails';
import { OFFICIAL_FORMS, PROCESS_STEPS, SERVICES } from '../utils/studioData';

interface ServiceDetailPageProps {
  slug: string;
  liveServices: ServiceDoc[];
  livePortfolio: PortfolioDoc[];
  onNavigate: (href: string) => void;
}

export function ServiceDetailPage({
  slug,
  liveServices,
  livePortfolio,
  onNavigate,
}: ServiceDetailPageProps) {
  const service = findServiceBySlug(slug);
  const [posterOpen, setPosterOpen] = useState(false);

  useEffect(() => {
    setPosterOpen(false);
  }, [service]);

  useEffect(() => {
    if (!posterOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPosterOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [posterOpen]);

  if (!service) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-24 text-center md:px-8">
        <h1 className="font-display text-3xl font-bold text-pearl">Service not found</h1>
        <p className="mt-3 text-sm text-mist">
          This service path does not match our 16 official studio categories.
        </p>
        <a
          href="/services"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/services');
          }}
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-violet px-6 text-sm font-semibold text-pearl hover:bg-cyan hover:text-[#030d0c]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Browse all 16 services
        </a>
      </div>
    );
  }

  const override = liveServices.find((s) => s.id === service.id);
  const detail = getServiceDetail(service);

  const matchingLive = livePortfolio.filter((p) =>
    detail.portfolioCategories.includes(p.category),
  );
  const relatedPortfolio = matchingLive.slice(0, 3).map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
    year: item.year,
    imageUrl: item.imageUrl,
    label: 'Published Work',
  }));

  const relatedServices = SERVICES.filter(
    (s) => s.category === service.category && s.id !== service.id,
  ).slice(0, 3);
  const serviceSeo = getServiceSeo(service.id);
  const relatedCourses = getRelatedCoursesForService(service.id);
  const contactHref = buildContactPath(`Service: ${override?.title || service.title}`);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: override?.title || service.title },
        ]}
        onNavigate={onNavigate}
      />

      {/* Hero Split */}
      <section className="grid grid-cols-1 items-center gap-10 border-b border-emerald-line pb-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-violet-soft uppercase">
            Service {service.number} · {service.category}
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)] font-bold leading-[1.06] tracking-tight text-pearl">
            {override?.title || service.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-mist md:text-base">
            {detail.overview}
          </p>
          {serviceSeo?.availabilityNote && (
            <p className="mt-3 text-xs font-medium text-cyan/90 md:text-sm">
              {serviceSeo.availabilityNote}
            </p>
          )}
          {override?.startingPrice && (
            <p className="mt-5 font-mono text-sm font-medium text-cyan">
              {override.startingPrice}
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={OFFICIAL_FORMS.clientRequirementsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-violet px-6 py-3 text-sm font-semibold text-pearl transition-all hover:bg-cyan hover:text-[#030d0c] hover:shadow-[0_0_24px_rgba(34,211,238,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
            >
              <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
              {OFFICIAL_FORMS.clientRequirementsLabel}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={contactHref}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(contactHref);
              }}
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-emerald-line bg-emerald-deep/70 px-5 text-sm font-medium text-pearl transition-colors hover:border-cyan/60 hover:text-cyan"
            >
              Discuss this project
            </a>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="inline-flex min-h-[48px] items-center gap-1.5 px-2 text-sm font-medium text-mist hover:text-pearl"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All 16 services
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          {detail.imageUrl ? (
            <button
              type="button"
              onClick={() => setPosterOpen(true)}
              aria-label={`View full ${override?.title || service.title} poster`}
              className="group mx-auto block w-fit max-w-full overflow-hidden rounded-3xl border border-violet-soft/25 bg-[#050708] shadow-[0_28px_80px_rgba(0,0,0,0.5)] focus-visible:outline-2 focus-visible:outline-cyan"
            >
              <img
                src={detail.imageUrl}
                alt={detail.imageAlt}
                className="block max-h-[600px] w-auto max-w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              />
              <span className="flex w-full items-center justify-center gap-1.5 border-t border-white/10 bg-[#04100f] py-2.5 text-xs font-medium text-mist transition-colors group-hover:text-cyan">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                Click to view full-size poster
              </span>
            </button>
          ) : (
            <div className="overflow-hidden rounded-3xl border border-violet-soft/25 shadow-[0_28px_80px_rgba(0,0,0,0.5)]">
              <DisciplineVisual
                imageAlt={detail.imageAlt}
                motif={detail.motif}
                palette={detail.palette}
                label={`AS Creative Hub · ${service.number}`}
                className="aspect-[16/10] w-full"
              />
            </div>
          )}
        </div>
      </section>

      {/* Deliverables & Ideal For */}
      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl font-bold text-pearl">What Is Included</h2>
            <span className="font-mono text-xs text-cyan tabular-nums">
              {detail.deliverableList.length} specialties
            </span>
          </div>
          <p className="mt-2 text-sm text-mist">
            Core deliverables tailored from our official service catalogue to match your brief and goals.
          </p>
          <ul
            className={`mt-6 grid grid-cols-1 gap-3 ${
              detail.deliverableList.length > 6 ? 'sm:grid-cols-2' : ''
            }`}
          >
            {detail.deliverableList.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-emerald-line bg-emerald-surface/40 p-3.5 text-sm text-pearl/95"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-soft" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <div className="aurora-glass rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-pearl">Ideal For</h2>
            <p className="mt-2 text-sm leading-relaxed text-mist">{detail.idealFor}</p>
            <div className="mt-5 border-t border-emerald-line pt-5">
              <p className="text-xs text-mist">Standard summary</p>
              <p className="mt-1 text-sm font-medium text-pearl">
                {override?.deliverables || service.deliverables}
              </p>
            </div>
            <a
              href={OFFICIAL_FORMS.clientRequirementsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-violet px-4 text-sm font-semibold text-pearl transition-colors hover:bg-cyan hover:text-[#030d0c]"
            >
              <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
              {OFFICIAL_FORMS.clientRequirementsLabel}
            </a>
          </div>
        </aside>
      </div>

      {/* How We Work */}
      <section className="mt-16 border-t border-emerald-line pt-14">
        <h2 className="font-display text-2xl font-bold text-pearl">Our Project Workflow</h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-emerald-line bg-emerald-deep p-5"
            >
              <span className="font-mono text-xs tabular-nums text-cyan">{step.number}</span>
              <h3 className="font-display mt-2 text-lg font-semibold text-pearl">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{step.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Relevant Portfolio Examples */}
      {relatedPortfolio.length > 0 && (
        <section className="mt-16 border-t border-emerald-line pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-pearl">
                Relevant Visual Examples
              </h2>
              <p className="mt-1 text-sm text-mist">
                Selected direction aligned with {service.title}.
              </p>
            </div>
            <a
              href="/portfolio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/portfolio');
              }}
              className="text-sm font-medium text-cyan hover:text-cyan-soft"
            >
              View full portfolio →
            </a>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedPortfolio.map((item) => (
              <a
                key={item.id}
                href="/portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/portfolio');
                }}
                className="group overflow-hidden rounded-2xl border border-emerald-line bg-emerald-deep transition-colors hover:border-cyan/60"
              >
                <div className="aspect-[4/3] overflow-hidden bg-emerald-void">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={`${item.title} – ${item.category} portfolio example by AS Creative Hub`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-mist">
                      {item.category}
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-xs text-cyan">{item.label}</p>
                  <p className="font-display mt-1 text-base font-semibold text-pearl group-hover:text-cyan">
                    {item.title}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="mt-16 border-t border-emerald-line pt-14">
          <h2 className="font-display text-2xl font-bold text-pearl">
            More in {service.category}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedServices.map((rel) => {
              const path = buildServicePath(rel.id);
              return (
                <a
                  key={rel.id}
                  href={path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(path);
                  }}
                  className="group rounded-2xl border border-emerald-line bg-emerald-deep p-5 transition-colors hover:border-violet-soft/60"
                >
                  <span className="font-mono text-xs tabular-nums text-violet-soft">
                    {rel.number}
                  </span>
                  <h3 className="font-display mt-1.5 text-lg font-semibold text-pearl group-hover:text-violet-soft">
                    {rel.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-mist">{rel.summary}</p>
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Related Courses (Cross-Division Internal Linking) */}
      {relatedCourses.length > 0 && (
        <section className="mt-16 border-t border-emerald-line pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-cyan uppercase">
                Learn This Skill
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold text-pearl">
                Related Courses &amp; Skill Development
              </h2>
              <p className="mt-1 text-sm text-mist">
                Build practical skills related to {service.title} via live and recorded online classes.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
              <a
                href="/courses"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/courses');
                }}
                className="text-cyan hover:text-cyan-soft"
              >
                All 15 courses →
              </a>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about');
                }}
                className="text-mist hover:text-pearl"
              >
                About AS Creative Hub
              </a>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {relatedCourses.map((course) => {
              const path = buildCoursePath(course.id);
              return (
                <a
                  key={course.id}
                  href={path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(path);
                  }}
                  className="group rounded-2xl border border-emerald-line bg-emerald-deep p-5 transition-colors hover:border-cyan/60"
                >
                  <span className="font-mono text-xs tabular-nums text-cyan">
                    Course {course.number} · {course.duration}
                  </span>
                  <h3 className="font-display mt-1.5 text-lg font-semibold text-pearl group-hover:text-cyan">
                    {course.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-mist">{course.description}</p>
                </a>
              );
            })}
          </div>
        </section>
      )}
      {posterOpen && detail.imageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${override?.title || service.title} full poster`}
          onClick={() => setPosterOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-8"
        >
          <button
            type="button"
            onClick={() => setPosterOpen(false)}
            aria-label="Close full poster view"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-[#050708]/90 text-pearl transition-colors hover:border-cyan hover:text-cyan"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <img
            src={detail.imageUrl}
            alt={detail.imageAlt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[94vw] rounded-2xl border border-white/15 bg-[#050708] object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
