import { SiteSettingsDoc } from '../lib/firestoreApi';
import { STUDIO_INFO } from '../utils/studioData';

interface AboutSectionProps {
  settings?: SiteSettingsDoc | null;
}

const PILLARS = [
  {
    number: '01',
    title: 'What We Do',
    body: 'We unite 16+ creative digital services—branding, graphic design, video editing, AI creations, UI/UX, and web development—with structured career learning through AS Creative Hub Academy.',
  },
  {
    number: '02',
    title: 'Creative Philosophy',
    body: 'Every visual and line of code serves a clear purpose. We favor clean hierarchy, disciplined color systems, and thoughtful craft over clutter or trend-chasing templates.',
  },
  {
    number: '03',
    title: 'Why Choose Us',
    body: 'Direct studio communication, transparent scope before work begins, organized editable source files, and responsive delivery across every screen size.',
  },
  {
    number: '04',
    title: 'Our Future Goals',
    body: 'Expanding practical bilingual mentorship, verifiable skill certification, and dependable digital execution for growing businesses and independent creators.',
  },
];

export function AboutSection({ settings }: AboutSectionProps) {
  const missionText =
    settings?.mission?.trim() ||
    'Empower businesses with purposeful creative digital work while equipping learners with practical, industry-ready design and tech skills.';
  const visionText =
    settings?.vision?.trim() ||
    'Build a trusted creative hub where ideas become sharp digital brands and aspiring talent grows from learning into sustainable freelance and studio careers.';

  return (
    <div id="about" className="mt-16 border-t border-hairline pt-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-gold">About {STUDIO_INFO.name}</p>
          <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-ivory md:text-3xl">
            Where creative execution meets practical education
          </h3>
          <p className="mt-4 text-sm leading-[1.75] text-muted">
            {STUDIO_INFO.name} started with a simple belief: great creative work and practical
            skill building belong under the same roof. We partner with founders, educators, and
            creators to craft standout brands, digital experiences, and learning pathways.
          </p>

          <div className="mt-6 space-y-4 border-t border-hairline pt-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                Our Mission
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ivory/90">{missionText}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-coral">
                Our Vision
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ivory/90">{visionText}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
          {PILLARS.map((item) => (
            <div
              key={item.number}
              className="rounded-xl border border-hairline bg-charcoal p-6 transition-colors duration-200 hover:border-gold/40"
            >
              <p className="font-display tabular-nums text-sm font-semibold text-gold">
                {item.number}.
              </p>
              <h4 className="font-display mt-3 text-lg font-semibold text-ivory">{item.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
