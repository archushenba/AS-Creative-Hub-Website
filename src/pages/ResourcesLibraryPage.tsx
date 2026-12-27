import {
  Bookmark,
  Clock,
  ExternalLink,
  Filter,
  GraduationCap,
  Lock,
  PlayCircle,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResourceAuthBanner } from '../components/ResourceAuthBanner';
import { ResourceCard } from '../components/ResourceCard';
import { useAuth } from '../context/AuthContext';
import {
  addBookmark,
  fetchMyBookmarks,
  fetchMyPremiumMembership,
  fetchMyResourceProgress,
  fetchMyStudentAccess,
  fetchProtectedResourceSecret,
  fetchPublishedResources,
  fetchResourceCategories,
  logAuthorizedDownload,
  removeBookmark,
  setResourceProgressState,
} from '../lib/resourcesApi';
import { ACADEMY_COURSES } from '../utils/academyData';
import {
  canAccessResource,
  computeCourseProgress,
  filterResources,
  getVideoEmbedUrl,
  mergeResourceCategories,
  PremiumMemberRecord,
  RESOURCE_FILE_FORMATS,
  ResourceCategoryRecord,
  ResourceItemRecord,
  ResourceSecretRecord,
  ResourceSection,
  StudentAccessRecord,
} from '../utils/resourcesData';
import { buildContactPath, buildResourceItemPath } from '../utils/router';

interface ResourcesLibraryPageProps {
  section: ResourceSection;
  onNavigate: (href: string) => void;
}

export function ResourcesLibraryPage({ section, onNavigate }: ResourcesLibraryPageProps) {
  const { user, isAdmin, signInWithGoogle } = useAuth();
  const isPremium = section === 'premium';

  const [items, setItems] = useState<ResourceItemRecord[]>([]);
  const [customCategories, setCustomCategories] = useState<ResourceCategoryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [premiumRecord, setPremiumRecord] = useState<PremiumMemberRecord | null>(null);
  const [studentAccess, setStudentAccess] = useState<StudentAccessRecord | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [courseId, setCourseId] = useState('All');
  const [fileFormat, setFileFormat] = useState('All');
  const [sort, setSort] = useState<'recent' | 'popular' | 'title'>('recent');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);

  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [lockedModal, setLockedModal] = useState<{ item: ResourceItemRecord; reason: string } | null>(null);
  const [videoModal, setVideoModal] = useState<{
    item: ResourceItemRecord;
    secret: ResourceSecretRecord;
    embedUrl: string | null;
  } | null>(null);

  // Reset section filters on switch between Premium and Student
  useEffect(() => {
    setCategory('All');
    setCourseId('All');
    setFileFormat('All');
    setSearch('');
    setFeaturedOnly(false);
    setBookmarkedOnly(false);
  }, [section]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError(null);

    Promise.all([fetchPublishedResources(section), fetchResourceCategories()])
      .then(([rows, cats]) => {
        if (!active) return;
        setItems(rows);
        setCustomCategories(cats);
      })
      .catch(() => {
        if (active) setLoadError('Could not load resources right now. Please try again shortly.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [section]);

  useEffect(() => {
    let active = true;
    if (!user) {
      setPremiumRecord(null);
      setStudentAccess(null);
      setBookmarkedIds(new Set());
      setCompletedIds(new Set());
      return;
    }

    Promise.all([
      fetchMyPremiumMembership(user.uid),
      fetchMyStudentAccess(user.uid),
      fetchMyBookmarks(user.uid),
      fetchMyResourceProgress(user.uid),
    ]).then(([prem, stud, bms, prog]) => {
      if (!active) return;
      setPremiumRecord(prem);
      setStudentAccess(stud);
      setBookmarkedIds(new Set(bms.map((b) => b.resourceId)));
      setCompletedIds(new Set(prog.filter((p) => p.completed).map((p) => p.resourceId)));
    });

    return () => {
      active = false;
    };
  }, [user]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const categories = useMemo(
    () => mergeResourceCategories(section, customCategories),
    [section, customCategories],
  );

  const accessContext = useMemo(
    () => ({
      isAdmin,
      hasActivePremium: premiumRecord?.status === 'active',
      studentAccessStatus: studentAccess?.status ?? ('none' as const),
      enrolledCourseIds: studentAccess?.courseIds ?? [],
    }),
    [isAdmin, premiumRecord, studentAccess],
  );

  const filteredItems = useMemo(
    () =>
      filterResources(items, {
        section,
        category,
        courseId: isPremium ? undefined : courseId,
        fileFormat,
        search,
        featuredOnly,
        bookmarkedIds,
        bookmarkedOnly,
        sort,
      }),
    [items, section, category, courseId, isPremium, fileFormat, search, featuredOnly, bookmarkedIds, bookmarkedOnly, sort],
  );

  const featuredItems = useMemo(
    () => items.filter((item) => item.featured).slice(0, 3),
    [items],
  );

  const recentItems = useMemo(
    () => [...items].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate)).slice(0, 4),
    [items],
  );

  const progressStats = useMemo(() => {
    const scope =
      !isPremium && courseId !== 'All'
        ? items.filter((item) => (item.courseId || '') === courseId)
        : items;
    return computeCourseProgress(scope, completedIds);
  }, [isPremium, courseId, items, completedIds]);

  const handleToggleBookmark = async (item: ResourceItemRecord) => {
    if (!user) {
      setToast('Sign in with Google above to save bookmarks to your account.');
      return;
    }
    const already = bookmarkedIds.has(item.id);
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (already) next.delete(item.id);
      else next.add(item.id);
      return next;
    });
    try {
      if (already) {
        await removeBookmark(user.uid, item.id);
        setToast('Removed from bookmarks.');
      } else {
        await addBookmark(user.uid, item);
        setToast('Saved to bookmarks.');
      }
    } catch {
      setBookmarkedIds((prev) => {
        const next = new Set(prev);
        if (already) next.add(item.id);
        else next.delete(item.id);
        return next;
      });
      setToast('Could not update bookmark. Please try again.');
    }
  };

  const handleToggleComplete = async (item: ResourceItemRecord) => {
    if (!user) {
      setToast('Sign in with Google above to track your learning progress.');
      return;
    }
    const nextDone = !completedIds.has(item.id);
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (nextDone) next.add(item.id);
      else next.delete(item.id);
      return next;
    });
    try {
      await setResourceProgressState(user.uid, item, nextDone);
      setToast(nextDone ? 'Marked as completed.' : 'Marked as in progress.');
    } catch {
      setCompletedIds((prev) => {
        const next = new Set(prev);
        if (nextDone) next.delete(item.id);
        else next.add(item.id);
        return next;
      });
      setToast('Could not save progress right now.');
    }
  };

  const handleDownload = async (item: ResourceItemRecord) => {
    if (!user) {
      setLockedModal({
        item,
        reason: isPremium
          ? 'Please sign in with Google to verify your active AS Creative Hub Premium membership.'
          : 'Please sign in with Google to verify your student enrollment for this course.',
      });
      return;
    }

    const clientCheck = canAccessResource(item, accessContext);
    if (!clientCheck.allowed) {
      setLockedModal({ item, reason: clientCheck.reason });
      return;
    }

    setBusyId(item.id);
    try {
      const secret = await fetchProtectedResourceSecret(item.id);
      if (!secret || (!secret.downloadUrl && !secret.videoUrl)) {
        setLockedModal({
          item,
          reason:
            'Your account could not unlock a file link for this item yet. Please ensure your membership or course enrollment is active, or contact support.',
        });
        return;
      }

      void logAuthorizedDownload({
        resourceId: item.id,
        resourceTitle: item.title,
        section: item.section,
        userId: user.uid,
        userEmail: user.email || '',
      });

      if (item.fileFormat === 'VIDEO' && secret.videoUrl) {
        setVideoModal({
          item,
          secret,
          embedUrl: getVideoEmbedUrl(secret.videoUrl),
        });
        return;
      }

      const targetUrl = secret.downloadUrl || secret.videoUrl;
      if (targetUrl) {
        const link = document.createElement('a');
        link.href = targetUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        link.remove();
        setToast(`Opening "${item.title}" in a new tab.`);
      }
    } catch {
      setToast('Unable to retrieve protected file right now.');
    } finally {
      setBusyId(null);
    }
  };

  const resetFilters = () => {
    setCategory('All');
    setCourseId('All');
    setFileFormat('All');
    setSearch('');
    setFeaturedOnly(false);
    setBookmarkedOnly(false);
    setSort('recent');
  };

  const hasActiveFilters =
    category !== 'All' ||
    courseId !== 'All' ||
    fileFormat !== 'All' ||
    search.trim().length > 0 ||
    featuredOnly ||
    bookmarkedOnly;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#060d1f] via-[#071128] to-[#050b18] text-[#e2e8f0]">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8 md:pt-12">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Resources', href: '/resources' },
            { label: isPremium ? 'Premium Resources' : 'Student Resources' },
          ]}
          onNavigate={onNavigate}
        />

        {/* Toast feedback */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 rounded-xl border border-[#38bdf8]/45 bg-[#0b1b3a] px-4 py-3 text-sm font-medium text-[#e0f2fe] shadow-2xl"
          >
            {toast}
          </div>
        )}

        {/* Section Header */}
        <header className="relative overflow-hidden rounded-3xl border border-[#3b82f6]/25 bg-gradient-to-br from-[#0b1630] via-[#09152d] to-[#060d1f] p-7 md:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#2563eb]/20 blur-3xl"
          />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-[#38bdf8] uppercase">
                {isPremium ? (
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {isPremium ? 'Section 01 · Exclusive Members Library' : 'Section 02 · Course-Wise Student Library'}
              </p>
              <h1 className="font-display mt-3 text-[clamp(2rem,4vw,3.3rem)] font-bold leading-tight tracking-tight text-white">
                {isPremium ? 'Premium Resources' : 'Student Resources'}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#94a3b8] md:text-base">
                {isPremium
                  ? 'Access curated e-books, advanced PDF guides, Canva & business templates, AI prompt packs, source files, and exclusive learning materials. Downloads require an active Premium membership.'
                  : 'Explore course-wise study materials, class notes, recorded lectures, assignments, practical exercises, coding files, and completion guides for verified AS Creative Hub students.'}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <a
                href={isPremium ? '/resources/student' : '/resources/premium'}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(isPremium ? '/resources/student' : '/resources/premium');
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#38bdf8]/40 bg-[#0d1f42] px-4 text-xs font-semibold text-[#e0f2fe] transition-colors hover:bg-[#1a3466]"
              >
                {isPremium ? 'Switch to Student Library →' : 'Switch to Premium Library →'}
              </a>
            </div>
          </div>
        </header>

        {/* Auth & Access Status Banner */}
        <div className="mt-6">
          <ResourceAuthBanner
            section={section}
            premiumRecord={premiumRecord}
            studentAccess={studentAccess}
            onNavigate={onNavigate}
          />
        </div>

        {/* Student Course Progress Summary */}
        {!isPremium && (
          <div className="mt-6 rounded-2xl border border-[#3b82f6]/20 bg-[#0b1630] p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-base font-semibold text-white">
                  Learning Progress
                  {courseId !== 'All'
                    ? ` · ${ACADEMY_COURSES.find((c) => c.id === courseId)?.title ?? ''}`
                    : ' · All Student Resources'}
                </h2>
                <p className="mt-0.5 text-xs text-[#94a3b8]">
                  {user
                    ? `${progressStats.completed} of ${progressStats.total} materials marked completed.`
                    : 'Sign in with Google to save your course completion progress.'}
                </p>
              </div>
              <span className="font-display text-2xl font-bold tabular-nums text-[#38bdf8]">
                {progressStats.percent}%
              </span>
            </div>
            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#060d1f]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#38bdf8] transition-all duration-500"
                style={{ width: `${progressStats.percent}%` }}
              />
            </div>
          </div>
        )}

        {/* Highlights: Featured & Recently Added */}
        {!loading && items.length > 0 && !hasActiveFilters && (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {featuredItems.length > 0 && (
              <div className="rounded-2xl border border-[#38bdf8]/25 bg-[#0b1630] p-5">
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#38bdf8] uppercase">
                  <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  Featured {isPremium ? 'Premium' : 'Student'} Picks
                </p>
                <div className="mt-3 divide-y divide-white/10">
                  {featuredItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNavigate(buildResourceItemPath(item.id))}
                      className="flex w-full items-center justify-between gap-3 py-2.5 text-left transition-colors hover:text-[#7dd3fc]"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-white">
                          {item.title}
                        </span>
                        <span className="block truncate text-xs text-[#94a3b8]">
                          {item.category} · {item.fileFormat}
                        </span>
                      </span>
                      <span className="shrink-0 text-xs font-medium text-[#38bdf8]">View →</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div
              className={`rounded-2xl border border-white/10 bg-[#0b1630] p-5 ${
                featuredItems.length === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#93c5fd] uppercase">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {isPremium ? 'Recently Added' : 'Recently Uploaded Materials'}
              </p>
              <div className="mt-3 divide-y divide-white/10">
                {recentItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(buildResourceItemPath(item.id))}
                    className="flex w-full items-center justify-between gap-3 py-2.5 text-left transition-colors hover:text-[#7dd3fc]"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-white">
                        {item.title}
                      </span>
                      <span className="block truncate text-xs text-[#94a3b8]">
                        {item.category} · {item.fileFormat}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-xs text-[#cbd5e1]">
                      {item.publishedDate}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Search & Filter Controls */}
        <section
          aria-label="Filter resources"
          className="mt-8 rounded-2xl border border-[#3b82f6]/20 bg-[#0b1630] p-5"
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
            <label className="relative flex items-center lg:col-span-2">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#64748b]" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Search ${isPremium ? 'e-books, templates, prompts' : 'notes, videos, assignments'}...`}
                className="min-h-[42px] w-full rounded-xl border border-white/15 bg-[#060d1f] pl-10 pr-4 text-sm text-white placeholder-[#64748b] focus:border-[#38bdf8] focus:outline-none"
              />
            </label>

            <select
              aria-label="Filter by file format"
              value={fileFormat}
              onChange={(e) => setFileFormat(e.target.value)}
              className="min-h-[42px] rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white focus:border-[#38bdf8] focus:outline-none"
            >
              <option value="All">All Formats</option>
              {RESOURCE_FILE_FORMATS.map((fmt) => (
                <option key={fmt} value={fmt}>
                  {fmt}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort resources"
              value={sort}
              onChange={(e) => setSort(e.target.value as 'recent' | 'popular' | 'title')}
              className="min-h-[42px] rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white focus:border-[#38bdf8] focus:outline-none"
            >
              <option value="recent">Sort: Recently Added</option>
              <option value="popular">Sort: Most Downloaded</option>
              <option value="title">Sort: Title (A–Z)</option>
            </select>
          </div>

          {/* Student Course-wise Selector */}
          {!isPremium && (
            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
              <label
                htmlFor="student-course-filter"
                className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#93c5fd]"
              >
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                Course Filter:
              </label>
              <select
                id="student-course-filter"
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
                className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white focus:border-[#38bdf8] focus:outline-none sm:max-w-md"
              >
                <option value="All">All 15 Official Academy Courses</option>
                {ACADEMY_COURSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.number}. {c.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Category Filter Chips */}
          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between gap-2 text-xs text-[#94a3b8]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#cbd5e1]">
                <Filter className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                Categories ({categories.length})
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFeaturedOnly((v) => !v)}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    featuredOnly
                      ? 'border-[#38bdf8] bg-[#2563eb]/25 text-[#bae6fd]'
                      : 'border-white/15 bg-[#060d1f] text-[#94a3b8] hover:text-white'
                  }`}
                >
                  <Star className="h-3 w-3" aria-hidden="true" />
                  Featured
                </button>
                <button
                  type="button"
                  onClick={() => setBookmarkedOnly((v) => !v)}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    bookmarkedOnly
                      ? 'border-[#38bdf8] bg-[#2563eb]/25 text-[#bae6fd]'
                      : 'border-white/15 bg-[#060d1f] text-[#94a3b8] hover:text-white'
                  }`}
                >
                  <Bookmark className="h-3 w-3" aria-hidden="true" />
                  Saved ({bookmarkedIds.size})
                </button>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#38bdf8] hover:text-[#7dd3fc]"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCategory('All')}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  category === 'All'
                    ? 'border-[#38bdf8] bg-[#2563eb] text-white'
                    : 'border-white/10 bg-[#060d1f] text-[#cbd5e1] hover:border-[#38bdf8]/45 hover:text-white'
                }`}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    category === cat
                      ? 'border-[#38bdf8] bg-[#2563eb] text-white'
                      : 'border-white/10 bg-[#060d1f] text-[#cbd5e1] hover:border-[#38bdf8]/45 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Results Count */}
        <div className="mt-6 flex items-center justify-between text-xs text-[#94a3b8]">
          <span>
            Showing <strong className="text-white">{filteredItems.length}</strong> of{' '}
            <strong className="text-white">{items.length}</strong> published{' '}
            {isPremium ? 'premium' : 'student'} resources
          </span>
        </div>

        {/* Grid / Empty / Loading States */}
        <div className="mt-4">
          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-[390px] animate-pulse rounded-2xl border border-white/10 bg-[#0b1630]"
                />
              ))}
            </div>
          ) : loadError ? (
            <div className="rounded-2xl border border-rose-500/35 bg-rose-950/25 p-8 text-center">
              <p className="text-sm text-rose-200">{loadError}</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#0b1630] px-6 py-16 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38bdf8]/35 bg-[#0f2447] text-[#38bdf8]">
                {isPremium ? <Sparkles className="h-6 w-6" /> : <GraduationCap className="h-6 w-6" />}
              </div>
              <h2 className="font-display mt-4 text-xl font-bold text-white">
                {items.length === 0
                  ? `No published ${isPremium ? 'Premium' : 'Student'} resources yet`
                  : 'No resources match your current filters'}
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-[#94a3b8]">
                {items.length === 0
                  ? 'Resources uploaded and published from the Resources Admin manager will appear here automatically with full preview, category filtering, and protected access.'
                  : 'Try adjusting your search keywords, category, course, or format filters.'}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex min-h-[42px] items-center rounded-xl border border-[#38bdf8]/45 bg-[#0d1f42] px-5 text-sm font-semibold text-white hover:bg-[#1a3466]"
                  >
                    Clear All Filters
                  </button>
                )}
                {isAdmin && (
                  <a
                    href="/resources/admin"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/resources/admin');
                    }}
                    className="inline-flex min-h-[42px] items-center rounded-xl bg-[#2563eb] px-5 text-sm font-semibold text-white hover:bg-[#3b82f6]"
                  >
                    Upload First Resource
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => {
                const access = canAccessResource(item, accessContext);
                return (
                  <ResourceCard
                    key={item.id}
                    item={item}
                    authorized={Boolean(user) && access.allowed}
                    bookmarked={bookmarkedIds.has(item.id)}
                    completed={completedIds.has(item.id)}
                    busy={busyId === item.id}
                    onPreview={(target) => onNavigate(buildResourceItemPath(target.id))}
                    onDownload={(target) => void handleDownload(target)}
                    onToggleBookmark={(target) => void handleToggleBookmark(target)}
                    onToggleComplete={
                      !isPremium ? (target) => void handleToggleComplete(target) : undefined
                    }
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Access Denied / Sign-In Modal */}
      {lockedModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="locked-resource-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setLockedModal(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#38bdf8]/40 bg-[#0b1630] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563eb]/20 text-[#38bdf8]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setLockedModal(null)}
                className="rounded-lg p-1.5 text-[#94a3b8] hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h2 id="locked-resource-title" className="font-display mt-4 text-xl font-bold text-white">
              Protected {lockedModal.item.section === 'premium' ? 'Premium' : 'Student'} Resource
            </h2>
            <p className="mt-2 text-sm text-[#cbd5e1]">{lockedModal.item.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-[#94a3b8]">{lockedModal.reason}</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {!user ? (
                <button
                  type="button"
                  onClick={() => {
                    setLockedModal(null);
                    void signInWithGoogle(isPremium ? 'client' : 'student');
                  }}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-xl bg-[#2563eb] px-4 text-sm font-semibold text-white hover:bg-[#3b82f6]"
                >
                  Sign in with Google
                </button>
              ) : (
                <a
                  href={buildContactPath(
                    `${isPremium ? 'Premium Membership' : 'Student Access'} — ${lockedModal.item.title}`,
                  )}
                  onClick={(e) => {
                    e.preventDefault();
                    const path = buildContactPath(
                      `${isPremium ? 'Premium Membership' : 'Student Access'} — ${lockedModal.item.title}`,
                    );
                    setLockedModal(null);
                    onNavigate(path);
                  }}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-xl bg-[#2563eb] px-4 text-sm font-semibold text-white hover:bg-[#3b82f6]"
                >
                  Request Access
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  const target = buildResourceItemPath(lockedModal.item.id);
                  setLockedModal(null);
                  onNavigate(target);
                }}
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-white/15 px-4 text-sm font-medium text-[#cbd5e1] hover:border-[#38bdf8]/50 hover:text-white"
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Recorded Video Player Modal */}
      {videoModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setVideoModal(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-[#38bdf8]/40 bg-[#0b1630] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex min-w-0 items-center gap-2">
                <PlayCircle className="h-5 w-5 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                <h2 id="video-modal-title" className="truncate font-display text-base font-semibold text-white">
                  {videoModal.item.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close video player"
                onClick={() => setVideoModal(null)}
                className="rounded-lg p-1.5 text-[#94a3b8] hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {videoModal.embedUrl ? (
              <div className="aspect-video w-full bg-black">
                <iframe
                  title={videoModal.item.title}
                  src={videoModal.embedUrl}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              <div className="p-8 text-center">
                <p className="text-sm text-[#cbd5e1]">
                  This video is hosted externally. Use the button below to watch securely.
                </p>
                {videoModal.secret.videoUrl && (
                  <a
                    href={videoModal.secret.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2563eb] px-5 text-sm font-semibold text-white hover:bg-[#3b82f6]"
                  >
                    Open Video Link
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
