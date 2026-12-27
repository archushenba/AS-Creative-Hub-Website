import { ArrowUpRight, Check } from 'lucide-react';
import { useMemo } from 'react';
import { PackageDoc } from '../lib/firestoreApi';
import { PACKAGES, PackageTier } from '../utils/studioData';

interface PackagesSectionProps {
  packageOverrides?: PackageDoc[];
  onSelectPackage: (servicePreset: string) => void;
}

export function PackagesSection({ packageOverrides = [], onSelectPackage }: PackagesSectionProps) {
  const tiers = useMemo<PackageTier[]>(() => {
    if (packageOverrides.length === 0) return PACKAGES;
    return packageOverrides.map((doc) => ({
      id: doc.id,
      name: doc.name,
      tagline: doc.tagline || `${doc.category} package`,
      priceLabel: doc.priceLabel,
      turnaround: doc.turnaround || 'Confirmed on scoping',
      highlights: (doc.highlightsText || '')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      recommended: Boolean(doc.recommended),
      servicePreset: doc.servicePreset || doc.name,
    }));
  }, [packageOverrides]);

  return (
    <section id="packages" className="border-b border-hairline bg-charcoal py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-gold">Transparent Starting Points</p>
          <h2
            className="font-display mt-2 text-balance font-bold tracking-[-0.025em] text-ivory"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            Flexible creative packages tailored to your scope
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Every quote is scoped honestly around deliverables and timeline. Start with a
            guided tier or request a custom mix of our 16+ services.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <article
              key={tier.id}
              className={`flex flex-col justify-between rounded-2xl border p-7 transition-colors duration-200 ${
                tier.recommended
                  ? 'border-gold/60 bg-[#141210]'
                  : 'border-hairline bg-obsidian hover:border-ivory/25'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-muted">{tier.turnaround}</span>
                  {tier.recommended && (
                    <span className="font-semibold text-gold">Recommended</span>
                  )}
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold text-ivory">{tier.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{tier.tagline}</p>

                <p className="font-display mt-6 tabular-nums text-2xl font-bold tracking-tight text-ivory">
                  {tier.priceLabel}
                </p>

                {tier.highlights.length > 0 && (
                  <ul className="mt-6 space-y-3 border-t border-hairline pt-6 text-sm text-ivory/90">
                    {tier.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.recommended ? 'text-gold' : 'text-coral'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(tier.servicePreset)}
                className={`mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  tier.recommended
                    ? 'bg-gold text-[#070709] hover:bg-gold-hover'
                    : 'border border-hairline bg-charcoal text-ivory hover:border-gold hover:text-gold'
                }`}
              >
                Request {tier.name}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
