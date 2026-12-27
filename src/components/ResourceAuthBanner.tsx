import { LogIn, LogOut, Shield, ShieldCheck, Sparkles, GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PremiumMemberRecord, StudentAccessRecord } from '../utils/resourcesData';

interface ResourceAuthBannerProps {
  section: 'overview' | 'premium' | 'student';
  premiumRecord: PremiumMemberRecord | null;
  studentAccess: StudentAccessRecord | null;
  onNavigate: (href: string) => void;
}

export function ResourceAuthBanner({
  section,
  premiumRecord,
  studentAccess,
  onNavigate,
}: ResourceAuthBannerProps) {
  const { authReady, user, isAdmin, authError, signInWithGoogle, signOutUser, clearAuthError } =
    useAuth();

  const hasPremium = isAdmin || premiumRecord?.status === 'active';
  const hasStudent = isAdmin || studentAccess?.status === 'active';

  return (
    <div className="rounded-2xl border border-[#3b82f6]/25 bg-[#0b1630]/95 p-5 shadow-[0_12px_36px_rgba(2,6,23,0.4)]">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#38bdf8] uppercase">
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              {user ? 'Account Verified' : 'Secure Library Access'}
            </span>
            {user && isAdmin && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#38bdf8]/45 bg-[#2563eb]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#7dd3fc]">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                Admin
              </span>
            )}
            {user && hasPremium && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#38bdf8]/40 bg-[#0d274e] px-2.5 py-0.5 text-[11px] font-semibold text-[#bae6fd]">
                <Sparkles className="h-3 w-3 text-[#38bdf8]" aria-hidden="true" />
                Premium Active
              </span>
            )}
            {user && hasStudent && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#94a3b8]/35 bg-[#102040] px-2.5 py-0.5 text-[11px] font-semibold text-[#e2e8f0]">
                <GraduationCap className="h-3 w-3 text-[#60a5fa]" aria-hidden="true" />
                Student Access
                {studentAccess && studentAccess.courseIds.length > 0
                  ? ` (${studentAccess.courseIds.length} ${studentAccess.courseIds.length === 1 ? 'course' : 'courses'})`
                  : ''}
              </span>
            )}
          </div>

          {!authReady ? (
            <p className="text-sm text-[#94a3b8]">Checking your account status...</p>
          ) : user ? (
            <p className="text-sm text-[#cbd5e1]">
              Signed in as <span className="font-semibold text-white">{user.displayName || user.email}</span>{' '}
              <span className="text-[#94a3b8]">({user.email})</span>
              {section === 'premium' && !hasPremium && (
                <span className="mt-1 block text-xs text-[#93c5fd]">
                  Your account does not have an active Premium membership yet. Contact AS Creative Hub to activate access.
                </span>
              )}
              {section === 'student' && !hasStudent && (
                <span className="mt-1 block text-xs text-[#93c5fd]">
                  Your student course access has not been activated yet. Enrolled students are verified by the academy admin.
                </span>
              )}
            </p>
          ) : (
            <p className="text-sm text-[#cbd5e1]">
              Browse previews publicly. Sign in with Google to unlock{' '}
              {section === 'premium'
                ? 'active Premium downloads and bookmarks.'
                : section === 'student'
                  ? 'enrolled Student materials, videos, and progress tracking.'
                  : 'Premium downloads, Student course libraries, bookmarks, and admin tools.'}
            </p>
          )}

          {authError && (
            <div className="flex items-center gap-3 pt-1 text-xs text-rose-300">
              <span>{authError}</span>
              <button
                type="button"
                onClick={clearAuthError}
                className="underline hover:text-white"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {user && isAdmin && (
            <a
              href="/resources/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/resources/admin');
              }}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#38bdf8]/45 bg-[#0f2447] px-4 text-xs font-semibold text-[#7dd3fc] transition-colors hover:bg-[#1e3a6b] hover:text-white"
            >
              Manage Resources
            </a>
          )}

          {authReady &&
            (user ? (
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#060d1f] px-4 text-xs font-medium text-[#cbd5e1] transition-colors hover:border-[#38bdf8]/50 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void signInWithGoogle(section === 'student' ? 'student' : 'client')}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(37,99,235,0.35)] transition-colors hover:bg-[#3b82f6] sm:text-sm"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Sign in with Google
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}
