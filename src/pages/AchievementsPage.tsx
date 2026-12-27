import { ArrowLeft, CheckCircle2, Clock, Compass } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { fetchPublicMilestones } from '../lib/aboutCmsApi';
import { DEFAULT_MILESTONES, MilestoneDoc, MilestoneStatus } from '../utils/aboutData';

interface AchievementsPageProps {
  onNavigate: (href: string) => void;
}

function statusMeta(status: MilestoneStatus) {
  if (status === 'completed') {
    return {
      label: 'completed',
      cls: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300',
      Icon: CheckCircle2,
    };
  }
  if (status === 'in progress') {
    return {
      label: 'in progress',
      cls: 'border-[#38bdf8]/35 bg-[#38bdf8]/10 text-[#7dd3fc]',
      Icon: Clock,
    };
  }
  return {
    label: 'planned',
    cls: 'border-[#94a3b8]/30 bg-white/5 text-[#cbd5e1]',
    Icon: Compass,
  };
}

export function AchievementsPage({ onNavigate }: AchievementsPageProps) {
  const [milestones, setMilestones] = useState<MilestoneDoc[]>(() => [...DEFAULT_MILESTONES]);

  useEffect(() => {
    let active = true;
    fetchPublicMilestones().then((live) => {
      if (!active || live.length === 0) return;
      setMilestones(live.filter((m) => m.published));
    });
    return () => {
      active = false;
    };
  }, []);

  const foundation = milestones.filter((m) => m.group === 'current');
  const ongoing = milestones.filter((m) => m.group === 'ongoing');
  const future = milestones.filter((m) => m.group === 'upcoming');

  const renderGroup = (heading: string, badge: string | undefined, items: MilestoneDoc[]) => (
    <section className="mt-10 border-t border-[#94a3b8]/20 pt-8 first:mt-10 first:border-t-0 first:pt-0">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="font-display text-2xl font-bold text-white">{heading}</h2>
        {badge && (
          <span className="rounded-lg border border-[#94a3b8]/30 bg-white/5 px-2.5 py-0.5 text-xs font-semibold tracking-wider text-[#94a3b8] uppercase">
            {badge}
          </span>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-[#94a3b8]/20 bg-[#050b18]/75 p-6 text-sm text-[#94a3b8]">
          No items listed yet.
        </div>
      ) : (
        <div className="mt-5 space-y-3.5">
          {items.map((item) => {
            const meta = statusMeta(item.status);
            const StatusIcon = meta.Icon;
            return (
              <article
                key={item.id}
                className="flex flex-col gap-3 rounded-2xl border border-[#94a3b8]/20 bg-[#071122]/85 p-5 backdrop-blur-xl sm:flex-row sm:items-start sm:justify-between"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                  {item.description && (
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#cbd5e1]">
                      {item.description}
                    </p>
                  )}
                </div>
                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border px-3 py-1 text-xs font-semibold tracking-wide uppercase ${meta.cls}`}
                >
                  <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  {meta.label}
                </span>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
          { label: 'Achievements & Milestones' },
        ]}
        onNavigate={onNavigate}
      />

      <header className="mt-4 rounded-3xl border border-[#38bdf8]/20 bg-gradient-to-br from-[#03050a] via-[#081226] to-[#040914] p-7 shadow-2xl md:p-12">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#38bdf8] uppercase">
          Every Step Is Part of Our Journey
        </p>
        <h1 className="font-display mt-3 bg-gradient-to-b from-white via-[#e2e8f0] to-[#94a3b8] bg-clip-text text-[clamp(2rem,4.5vw,3.4rem)] font-bold tracking-tight text-transparent">
          Achievements &amp; Milestones
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94a3b8] md:text-base">
          Every milestone represents progress, learning and development.
        </p>
      </header>

      <div className="mt-10">
        {renderGroup('2026 – Foundation', undefined, foundation)}
        {renderGroup('Ongoing Development', 'In Progress', ongoing)}
        {renderGroup('Future Milestones', 'Future Aspirations', future)}
      </div>

      <div className="mt-12">
        <a
          href="/about"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/about');
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#94a3b8]/30 bg-white/5 px-5 text-sm font-medium text-[#e2e8f0] transition-colors hover:border-[#38bdf8]/50 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to About
        </a>
      </div>
    </div>
  );
}
