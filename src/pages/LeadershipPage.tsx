import { ArrowLeft, ArrowRight, CheckCircle2, UserCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { fetchPublicTeamMembers } from '../lib/aboutCmsApi';
import {
  DEFAULT_TEAM_MEMBERS,
  getInitials,
  LEADERSHIP_RESPONSIBILITIES,
  OUR_TEAM_COPY,
  TeamMemberDoc,
} from '../utils/aboutData';

interface LeadershipPageProps {
  onNavigate: (href: string) => void;
}

export function LeadershipPage({ onNavigate }: LeadershipPageProps) {
  const [members, setMembers] = useState<TeamMemberDoc[]>(() => [...DEFAULT_TEAM_MEMBERS]);

  useEffect(() => {
    let active = true;
    fetchPublicTeamMembers().then((live) => {
      if (!active || live.length === 0) return;
      setMembers(live.filter((m) => m.published));
    });
    return () => {
      active = false;
    };
  }, []);

  const founder = members.find((m) => m.isFounder) ?? members[0];
  const otherMembers = members.filter((m) => m.id !== founder?.id);

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
          { label: 'Leadership & Team' },
        ]}
        onNavigate={onNavigate}
      />

      <header className="mt-4 rounded-3xl border border-[#38bdf8]/20 bg-gradient-to-br from-[#03050a] via-[#081226] to-[#040914] p-7 shadow-2xl md:p-12">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#38bdf8] uppercase">
          The People Behind AS Creative Hub
        </p>
        <h1 className="font-display mt-3 bg-gradient-to-b from-white via-[#e2e8f0] to-[#94a3b8] bg-clip-text text-[clamp(2rem,4.5vw,3.4rem)] font-bold tracking-tight text-transparent">
          Leadership &amp; Team
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94a3b8] md:text-base">
          AS Creative Hub is driven by vision, creativity, leadership and continuous development.
        </p>
      </header>

      {founder && (
        <section aria-labelledby="founder-heading" className="mt-10">
          <div className="rounded-3xl border border-[#38bdf8]/30 bg-[#071122]/85 p-7 shadow-xl backdrop-blur-xl md:p-10">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#38bdf8] uppercase">
              Founder &amp; Leadership
            </p>
            <div className="mt-5 flex flex-col gap-7 md:flex-row md:items-center">
              <div
                aria-hidden="true"
                className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-[#38bdf8]/40 bg-gradient-to-br from-[#0d1f3a] to-[#050b18] font-display text-2xl font-bold tracking-wider text-[#7dd3fc] shadow-lg md:h-28 md:w-28 md:text-3xl"
              >
                {founder.initials || getInitials(founder.name)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#7dd3fc] uppercase">
                  <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {founder.role}
                </div>
                <h2
                  id="founder-heading"
                  className="font-display mt-2 text-2xl font-bold text-white md:text-3xl"
                >
                  {founder.name}
                </h2>
                {founder.bio && (
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#cbd5e1] md:text-base">
                    {founder.bio}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-8 border-t border-[#94a3b8]/15 pt-6">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-[#94a3b8] uppercase">
                Leadership Responsibilities
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {LEADERSHIP_RESPONSIBILITIES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#e2e8f0]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="team-heading" className="mt-10 rounded-3xl border border-[#94a3b8]/20 bg-[#050b18]/80 p-7 md:p-9">
        <h2 id="team-heading" className="font-display text-2xl font-bold text-white">
          {OUR_TEAM_COPY.heading}
        </h2>
        <div className="mt-3 max-w-3xl space-y-2 text-sm leading-relaxed text-[#cbd5e1]">
          {OUR_TEAM_COPY.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        {otherMembers.length > 0 && (
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherMembers.map((member) => (
              <article
                key={member.id}
                className="rounded-2xl border border-[#94a3b8]/20 bg-[#071122]/85 p-6"
              >
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#38bdf8]/30 bg-[#0d1f3a] font-display text-lg font-bold text-[#7dd3fc]"
                >
                  {member.initials || getInitials(member.name)}
                </div>
                <h3 className="font-display mt-4 text-lg font-bold text-white">{member.name}</h3>
                <p className="mt-1 text-xs font-semibold tracking-wider text-[#38bdf8] uppercase">
                  {member.role}
                </p>
                {member.bio && (
                  <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1]">{member.bio}</p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="mt-12 flex flex-wrap items-center gap-4">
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
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/contact');
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2563eb] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#38bdf8] hover:text-[#03050a]"
        >
          Contact Us
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
