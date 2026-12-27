import {
  ArrowLeft,
  Bookmark,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  HardDrive,
  Lock,
  PlayCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResourceAuthBanner } from '../components/ResourceAuthBanner';
import { useAuth } from '../context/AuthContext';
import {
  addBookmark,
  fetchMyBookmarks,
  fetchMyPremiumMembership,
  fetchMyResourceProgress,
  fetchMyStudentAccess,
  fetchProtectedResourceSecret,
  fetchResourceItemById,
  logAuthorizedDownload,
  removeBookmark,
  setResourceProgressState,
} from '../lib/resourcesApi';
import {
  canAccessResource,
  getVideoEmbedUrl,
  PremiumMemberRecord,
  ResourceItemRecord,
  ResourceSecretRecord,
  StudentAccessRecord,
} from '../utils/resourcesData';
import { buildContactPath } from '../utils/router';

interface ResourceDetailPageProps {
  id: string;
  onNavigate: (href: string) => void;
}

export function ResourceDetailPage({ id, onNavigate }: ResourceDetailPageProps) {
  const { user, isAdmin, signInWithGoogle } = useAuth();

  const [item, setItem] = useState<ResourceItemRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [secret, setSecret] = useState<ResourceSecretRecord | null>(null);
  const [checkingSecret, setCheckingSecret] = useState(false);

  const [premiumRecord, setPremiumRecord] = useState<PremiumMemberRecord | null>(null);
  const [studentAccess, setStudentAccess] = useState<StudentAccessRecord | null>(null);
  const [bookmarked, setBookmarked] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setItem(null);
    setSecret(null);

    fetchResourceItemById(id)
      .then((docItem) => {
        if (active) setItem(docItem);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    let active = true;
    if (!user) {
      setPremiumRecord(null);
      setStudentAccess(null);
      setBookmarked(false);
      setCompleted(false);
      setSecret(null);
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
      setBookmarked(bms.some((b) => b.resourceId === id));
      setCompleted(prog.some((p) => p.resourceId === id && p.completed));
    });

    return () => {
      active = false;
    };
  }, [user, id]);

  const accessResult = useMemo(() => {
    if (!item) return { allowed: false, reason: '' };
    return canAccessResource(item, {
      isAdmin,
      hasActivePremium: premiumRecord?.status === 'active',
      studentAccessStatus: studentAccess?.status ?? 'none',
      enrolledCourseIds: studentAccess?.courseIds ?? [],
    });
  }, [item, isAdmin, premiumRecord, studentAccess]);

  // Fetch protected download/video links strictly when user appears authorized
  useEffect(() => {
    let active = true;
    if (!item || !user || !accessResult.allowed) {
      setSecret(null);
      return;
    }
    setCheckingSecret(true);
    fetchProtectedResourceSecret(item.id)
      .then((sec) => {
        if (active) setSecret(sec);
      })
      .finally(() => {
        if (active) setCheckingSecret(false);
      });

    return () => {
      active = false;
    };
  }, [item, user, accessResult.allowed]);

  const handleToggleBookmark = async () => {
    if (!item || !user) {
      setNotice('Sign in with Google above to bookmark this resource.');
      return;
    }
    const next = !bookmarked;
    setBookmarked(next);
    try {
      if (next) await addBookmark(user.uid, item);
      else await removeBookmark(user.uid, item.id);
      setNotice(next ? 'Saved to bookmarks.' : 'Removed from bookmarks.');
    } catch {
      setBookmarked(!next);
      setNotice('Could not update bookmark right now.');
    }
  };

  const handleToggleComplete = async () => {
    if (!item || !user) {
      setNotice('Sign in with Google above to track your completion status.');
      return;
    }
    const next = !completed;
    setCompleted(next);
    try {
      await setResourceProgressState(user.uid, item, next);
      setNotice(next ? 'Marked as completed.' : 'Marked as in progress.');
    } catch {
      setCompleted(!next);
      setNotice('Could not save progress right now.');
    }
  };

  const handleProtectedDownload = () => {
    if (!item || !user || !secret?.downloadUrl) return;
    void logAuthorizedDownload({
      resourceId: item.id,
      resourceTitle: item.title,
      section: item.section,
      userId: user.uid,
      userEmail: user.email || '',
    });
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#060d1f] px-5 py-16 md:px-8">
        <div className="mx-auto max-w-5xl animate-pulse space-y-6">
          <div className="h-8 w-56 rounded-lg bg-[#0b1630]" />
          <div className="h-80 rounded-3xl bg-[#0b1630]" />
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#060d1f] px-5 py-20 text-center text-[#e2e8f0] md:px-8">
        <div className="mx-auto max-w-lg rounded-3xl border border-white/10 bg-[#0b1630] p-10">
          <h1 className="font-display text-2xl font-bold text-white">Resource not found</h1>
          <p className="mt-2 text-sm text-[#94a3b8]">
            This resource may have been unpublished, removed, or the link may be incorrect.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/resources')}
            className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2563eb] px-5 text-sm font-semibold text-white hover:bg-[#3b82f6]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Resources
          </button>
        </div>
      </div>
    );
  }

  const isPremium = item.section === 'premium';
  const sectionPath = isPremium ? '/resources/premium' : '/resources/student';
  const embedUrl = getVideoEmbedUrl(secret?.videoUrl);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#060d1f] via-[#071128] to-[#050b18] text-[#e2e8f0]">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:px-8 md:pt-12">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Resources', href: '/resources' },
            { label: isPremium ? 'Premium Resources' : 'Student Resources', href: sectionPath },
            { label: item.title },
          ]}
          onNavigate={onNavigate}
        />

        <div className="mb-6">
          <ResourceAuthBanner
            section={item.section}
            premiumRecord={premiumRecord}
            studentAccess={studentAccess}
            onNavigate={onNavigate}
          />
        </div>

        {notice && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-[#38bdf8]/40 bg-[#0b2144] px-4 py-3 text-sm text-[#e0f2fe]"
          >
            {notice}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Thumbnail + Preview Overview */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#3b82f6]/25 bg-[#0b1630]">
              {item.thumbnailUrl ? (
                <img
                  src={item.thumbnailUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="block aspect-[16/10] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#10254a] to-[#060d1f]">
                  {item.fileFormat === 'VIDEO' ? (
                    <PlayCircle className="h-14 w-14 text-[#38bdf8]" aria-hidden="true" />
                  ) : (
                    <FileText className="h-14 w-14 text-[#93c5fd]" aria-hidden="true" />
                  )}
                  <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#cbd5e1]">
                    {item.fileFormat}
                  </span>
                </div>
              )}
            </div>

            <section className="rounded-3xl border border-white/10 bg-[#0b1630] p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#38bdf8]/45 bg-[#2563eb]/20 px-3 py-1 text-xs font-semibold text-[#bae6fd]">
                  {isPremium ? (
                    <Sparkles className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                  ) : (
                    <GraduationCap className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
                  )}
                  {isPremium ? 'Premium Access' : 'Student Access'}
                </span>
                <span className="rounded-full border border-white/15 bg-[#060d1f] px-3 py-1 text-xs font-medium text-[#cbd5e1]">
                  {item.category}
                </span>
                {item.courseTitle && (
                  <span className="rounded-full border border-[#3b82f6]/35 bg-[#0d1f42] px-3 py-1 text-xs font-medium text-[#93c5fd]">
                    {item.courseTitle}
                  </span>
                )}
              </div>

              <h1 className="font-display mt-4 text-3xl font-bold leading-tight text-white md:text-4xl">
                {item.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#cbd5e1]">{item.description}</p>

              {item.previewSummary && (
                <div className="mt-6 rounded-2xl border border-white/10 bg-[#060d1f] p-5">
                  <h2 className="text-xs font-semibold tracking-[0.16em] text-[#38bdf8] uppercase">
                    Preview Summary
                  </h2>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#cbd5e1]">
                    {item.previewSummary}
                  </p>
                </div>
              )}
            </section>
          </div>

          {/* Right: File Metadata & Protected Download / Video Panel */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#38bdf8]/30 bg-gradient-to-b from-[#0d1f42] to-[#081226] p-6 shadow-2xl">
              <h2 className="font-display text-lg font-bold text-white">File Information</h2>
              <dl className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-[#94a3b8]">
                    <FileText className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
                    Format
                  </dt>
                  <dd className="font-mono font-semibold text-white">{item.fileFormat}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-[#94a3b8]">
                    <HardDrive className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
                    File Size
                  </dt>
                  <dd className="font-medium text-white">
                    {item.fileSize || (item.fileFormat === 'VIDEO' ? 'Streaming Video' : '—')}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-[#94a3b8]">
                    <Calendar className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
                    Published
                  </dt>
                  <dd className="tabular-nums font-medium text-white">{item.publishedDate}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-[#94a3b8]">
                    <ShieldCheck className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
                    Access Level
                  </dt>
                  <dd className="font-medium text-[#bae6fd]">
                    {isPremium ? 'Active Premium Member' : 'Enrolled Student'}
                  </dd>
                </div>
              </dl>

              {/* Action Controls */}
              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => void handleToggleBookmark()}
                  className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors ${
                    bookmarked
                      ? 'border-[#38bdf8] bg-[#2563eb] text-white'
                      : 'border-white/15 bg-[#060d1f] text-[#cbd5e1] hover:border-[#38bdf8]/55 hover:text-white'
                  }`}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? 'fill-current' : ''}`} aria-hidden="true" />
                  {bookmarked ? 'Bookmarked' : 'Bookmark'}
                </button>
                {!isPremium && (
                  <button
                    type="button"
                    onClick={() => void handleToggleComplete()}
                    className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors ${
                      completed
                        ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                        : 'border-white/15 bg-[#060d1f] text-[#cbd5e1] hover:border-[#38bdf8]/55 hover:text-white'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {completed ? 'Completed' : 'Mark Complete'}
                  </button>
                )}
              </div>

              {/* Protected Access Block */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-[#060d1f] p-4">
                {!user ? (
                  <div className="space-y-3 text-center">
                    <Lock className="mx-auto h-6 w-6 text-[#38bdf8]" aria-hidden="true" />
                    <p className="text-sm font-semibold text-white">Sign in to unlock</p>
                    <p className="text-xs leading-relaxed text-[#94a3b8]">
                      Protected download links and recorded videos are verified via Google Sign-In
                      and Firestore Security Rules.
                    </p>
                    <button
                      type="button"
                      onClick={() => void signInWithGoogle(isPremium ? 'client' : 'student')}
                      className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl bg-[#2563eb] px-4 text-sm font-semibold text-white hover:bg-[#3b82f6]"
                    >
                      Sign in with Google
                    </button>
                  </div>
                ) : !accessResult.allowed ? (
                  <div className="space-y-3 text-center">
                    <Lock className="mx-auto h-6 w-6 text-[#38bdf8]" aria-hidden="true" />
                    <p className="text-sm font-semibold text-white">Access Restricted</p>
                    <p className="text-xs leading-relaxed text-[#94a3b8]">{accessResult.reason}</p>
                    <a
                      href={buildContactPath(
                        `${isPremium ? 'Premium Access' : 'Student Enrollment'} — ${item.title}`,
                      )}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(
                          buildContactPath(
                            `${isPremium ? 'Premium Access' : 'Student Enrollment'} — ${item.title}`,
                          ),
                        );
                      }}
                      className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl bg-[#2563eb] px-4 text-sm font-semibold text-white hover:bg-[#3b82f6]"
                    >
                      Request Access
                    </a>
                  </div>
                ) : checkingSecret ? (
                  <p className="py-4 text-center text-xs text-[#94a3b8]">
                    Verifying protected link...
                  </p>
                ) : secret && (secret.downloadUrl || secret.videoUrl) ? (
                  <div className="space-y-3">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      Access verified for your account
                    </p>

                    {embedUrl && (
                      <div className="aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                        <iframe
                          title={item.title}
                          src={embedUrl}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          referrerPolicy="strict-origin-when-cross-origin"
                          className="h-full w-full border-0"
                        />
                      </div>
                    )}

                    {secret.downloadUrl && (
                      <a
                        href={secret.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleProtectedDownload}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#3b82f6]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Download {item.fileFormat}
                      </a>
                    )}

                    {secret.videoUrl && !embedUrl && (
                      <a
                        href={secret.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#38bdf8]/45 bg-[#0f2447] px-4 text-sm font-semibold text-[#e0f2fe] hover:bg-[#1a3a70]"
                      >
                        <PlayCircle className="h-4 w-4" aria-hidden="true" />
                        Open Recorded Video
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {secret.accessInstructions && (
                      <p className="rounded-lg border border-white/10 bg-[#0b1630] p-3 text-xs leading-relaxed text-[#cbd5e1]">
                        {secret.accessInstructions}
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="py-3 text-center text-xs leading-relaxed text-[#94a3b8]">
                    Your account is authorized, but no file or video URL has been attached to this
                    resource yet. Please check back soon or contact support.
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onNavigate(sectionPath)}
                className="mt-5 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 text-xs font-medium text-[#cbd5e1] hover:border-[#38bdf8]/50 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to {isPremium ? 'Premium Resources' : 'Student Resources'}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
