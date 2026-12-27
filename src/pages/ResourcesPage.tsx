import {
  ArrowRight,
  GraduationCap,
  Lock,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResourceAuthBanner } from '../components/ResourceAuthBanner';
import { useAuth } from '../context/AuthContext';
import {
  fetchMyPremiumMembership,
  fetchMyStudentAccess,
  fetchPublishedResources,
} from '../lib/resourcesApi';
import {
  PREMIUM_RESOURCE_CATEGORIES,
  PremiumMemberRecord,
  RESOURCE_BRAND,
  ResourceItemRecord,
  STUDENT_RESOURCE_CATEGORIES,
  StudentAccessRecord,
} from '../utils/resourcesData';

interface ResourcesPageProps {
  onNavigate: (href: string) => void;
}

export function ResourcesPage({ onNavigate }: ResourcesPageProps) {
  const { user } = useAuth();
  const [items, setItems] = useState<ResourceItemRecord[]>([]);
  const [premiumRecord, setPremiumRecord] = useState<PremiumMemberRecord | null>(null);
  const [studentAccess, setStudentAccess] = useState<StudentAccessRecord | null>(null);

  useEffect(() => {
    let active = true;
    void fetchPublishedResources().then((rows) => {
      if (active) setItems(rows);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    if (!user) {
      setPremiumRecord(null);
      setStudentAccess(null);
      return;
    }
    void Promise.all([
      fetchMyPremiumMembership(user.uid),
      fetchMyStudentAccess(user.uid),
    ]).then(([prem, stud]) => {
      if (!active) return;
      setPremiumRecord(prem);
      setStudentAccess(stud);
    });
    return () => {
      active = false;
    };
  }, [user]);

  const premiumCount = items.filter((i) => i.section === 'premium').length;
  const studentCount = items.filter((i) => i.section === 'student').length;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#060d1f] via-[#071128] to-[#050b18] text-[#e2e8f0]">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8 md:pt-14">
        <Breadcrumbs
          items={[{ label: 'Home', href: '/' }, { label: 'Resources' }]}
          onNavigate={onNavigate}
        />

        {/* Hero */}
        <header className="relative overflow-hidden rounded-3xl border border-[#3b82f6]/25 bg-gradient-to-br from-[#0b1630] via-[#09152d] to-[#060d1f] p-8 shadow-[0_28px_80px_rgba(2,6,23,0.6)] md:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2563eb]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[#38bdf8]/12 blur-3xl"
          />

          <div className="relative max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold tracking-[0.18em] text-[#38bdf8] uppercase">
              <span>{RESOURCE_BRAND.heroHeading}</span>
              <span aria-hidden="true" className="text-[#475569]">•</span>
              <span className="inline-flex items-center gap-1 text-[#cbd5e1]">
                <MapPin className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                {RESOURCE_BRAND.location} · Est. {RESOURCE_BRAND.established}
              </span>
            </div>

            <h1 className="font-display mt-4 text-[clamp(2.3rem,5vw,4.15rem)] font-bold leading-[1.06] tracking-tight text-white">
              {RESOURCE_BRAND.heroTitle}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94a3b8] md:text-lg">
              {RESOURCE_BRAND.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/resources/premium"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/resources/premium');
                }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#2563eb] px-6 text-sm font-semibold text-white shadow-[0_0_28px_rgba(37,99,235,0.4)] transition-colors hover:bg-[#3b82f6]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Explore Premium Resources
              </a>
              <a
                href="/resources/student"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/resources/student');
                }}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#94a3b8]/35 bg-[#0e1d3c] px-6 text-sm font-semibold text-[#e2e8f0] transition-colors hover:border-[#38bdf8] hover:text-white"
              >
                <GraduationCap className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
                Open Student Library
              </a>
            </div>
          </div>
        </header>

        {/* Auth & Access Status Banner */}
        <div className="mt-8">
          <ResourceAuthBanner
            section="overview"
            premiumRecord={premiumRecord}
            studentAccess={studentAccess}
            onNavigate={onNavigate}
          />
        </div>

        {/* EXACTLY TWO MAIN SECTIONS */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* SECTION 1: PREMIUM RESOURCES */}
          <section className="flex flex-col rounded-3xl border border-[#38bdf8]/30 bg-gradient-to-b from-[#0d1d3d] to-[#081226] p-7 shadow-[0_24px_64px_rgba(2,6,23,0.5)] md:p-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-[#38bdf8] uppercase">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Section 01 · Exclusive Access
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white">
                  Premium Resources
                </h2>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#38bdf8]/40 bg-[#2563eb]/20 px-3 py-1 text-xs font-semibold text-[#bae6fd]">
                <Lock className="h-3 w-3" aria-hidden="true" />
                Members Only
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#94a3b8]">
              Curated e-books, advanced PDF guides, Canva &amp; business templates, AI prompt
              collections, source files, and exclusive learning kits for active Premium members.
            </p>

            <div className="mt-5 flex flex-wrap gap-4 border-y border-white/10 py-4 text-xs">
              <div>
                <span className="text-[#64748b]">Categories</span>
                <p className="font-display mt-0.5 text-lg font-bold tabular-nums text-white">12</p>
              </div>
              <div>
                <span className="text-[#64748b]">Published Items</span>
                <p className="font-display mt-0.5 text-lg font-bold tabular-nums text-[#38bdf8]">
                  {premiumCount}
                </p>
              </div>
              <div>
                <span className="text-[#64748b]">Access Requirement</span>
                <p className="mt-1 font-medium text-[#cbd5e1]">Active Premium Membership</p>
              </div>
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {PREMIUM_RESOURCE_CATEGORIES.map((category, idx) => (
                <li
                  key={category}
                  className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-[#071128]/90 px-3.5 py-2.5 text-xs font-medium text-[#e2e8f0]"
                >
                  <span className="font-mono text-[10px] text-[#38bdf8]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="truncate">{category}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-7">
              <a
                href="/resources/premium"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/resources/premium');
                }}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#3b82f6]"
              >
                Open Premium Resources
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* SECTION 2: STUDENT RESOURCES */}
          <section className="flex flex-col rounded-3xl border border-[#94a3b8]/30 bg-gradient-to-b from-[#0f1c38] to-[#081226] p-7 shadow-[0_24px_64px_rgba(2,6,23,0.5)] md:p-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-[#93c5fd] uppercase">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  Section 02 · Course-Wise Library
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white">
                  Student Resources
                </h2>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#94a3b8]/40 bg-[#1e293b]/80 px-3 py-1 text-xs font-semibold text-[#e2e8f0]">
                <ShieldCheck className="h-3 w-3 text-[#60a5fa]" aria-hidden="true" />
                Enrolled Students
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#94a3b8]">
              Structured study materials, class notes, recorded lectures, assignments, practical
              exercises, coding files, and completion guides linked directly to your enrolled course.
            </p>

            <div className="mt-5 flex flex-wrap gap-4 border-y border-white/10 py-4 text-xs">
              <div>
                <span className="text-[#64748b]">Categories</span>
                <p className="font-display mt-0.5 text-lg font-bold tabular-nums text-white">12</p>
              </div>
              <div>
                <span className="text-[#64748b]">Published Items</span>
                <p className="font-display mt-0.5 text-lg font-bold tabular-nums text-[#93c5fd]">
                  {studentCount}
                </p>
              </div>
              <div>
                <span className="text-[#64748b]">Access Requirement</span>
                <p className="mt-1 font-medium text-[#cbd5e1]">Verified Course Enrollment</p>
              </div>
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {STUDENT_RESOURCE_CATEGORIES.map((category, idx) => (
                <li
                  key={category}
                  className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-[#071128]/90 px-3.5 py-2.5 text-xs font-medium text-[#e2e8f0]"
                >
                  <span className="font-mono text-[10px] text-[#93c5fd]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="truncate">{category}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-7">
              <a
                href="/resources/student"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/resources/student');
                }}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#38bdf8]/45 bg-[#102347] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a6d]"
              >
                Open Student Resources
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>

        {/* Security Assurance Strip */}
        <div className="mt-12 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#071128] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 text-sm text-[#cbd5e1]">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#38bdf8]" aria-hidden="true" />
            <span>
              Protected download links and recorded videos are isolated from public catalog metadata
              and verified by Firebase Authentication &amp; Firestore Security Rules.
            </span>
          </div>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="shrink-0 text-xs font-semibold text-[#38bdf8] hover:text-[#7dd3fc]"
          >
            Request Access →
          </a>
        </div>
      </div>
    </div>
  );
}
