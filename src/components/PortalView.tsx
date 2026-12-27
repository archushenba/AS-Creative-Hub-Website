import {
  AlertCircle,
  ArrowLeft,
  BadgeCheck,
  BookOpen,
  Briefcase,
  GraduationCap,
  LogOut,
  ShieldCheck,
  User,
} from 'lucide-react';
import { FormEvent, useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  AnnouncementDoc,
  AssignmentDoc,
  CertificateDoc,
  createEnrollment,
  EnrollmentDoc,
  fetchCollectionPublic,
  fetchMyCertificates,
  fetchMyEnrollments,
  fetchMyInquiries,
  getReadableFirebaseError,
  InquiryDoc,
  isSafeUrl,
} from '../lib/firestoreApi';
import { ACADEMY_COURSES, AcademyCourse } from '../utils/academyData';
import { AdminDashboard } from './AdminDashboard';

interface PortalViewProps {
  pendingEnrollCourse: AcademyCourse | null;
  onClearPendingCourse: () => void;
  onBackHome: (hash?: string) => void;
  onPublicDataChanged: () => void;
}

export function PortalView({
  pendingEnrollCourse,
  onClearPendingCourse,
  onBackHome,
  onPublicDataChanged,
}: PortalViewProps) {
  const { authReady, user, profile, isAdmin, authError, signInWithGoogle, signOutUser, updateProfileDetails, clearAuthError } = useAuth();
  const [tab, setTab] = useState<'student' | 'client' | 'admin'>('student');
  const [entryRole, setEntryRole] = useState<'student' | 'client'>('student');
  const [loadingData, setLoadingData] = useState(false);
  const [notice, setNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const [enrollments, setEnrollments] = useState<EnrollmentDoc[]>([]);
  const [certificates, setCertificates] = useState<CertificateDoc[]>([]);
  const [assignments, setAssignments] = useState<(AssignmentDoc & { id: string })[]>([]);
  const [announcements, setAnnouncements] = useState<(AnnouncementDoc & { id: string })[]>([]);
  const [inquiries, setInquiries] = useState<InquiryDoc[]>([]);

  const [enrollCourseId, setEnrollCourseId] = useState(ACADEMY_COURSES[0]?.id || 'freelancing');
  const [enrollLevel, setEnrollLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [enrollNotes, setEnrollNotes] = useState('');

  const [profileForm, setProfileForm] = useState({
    displayName: '',
    phone: '',
    businessName: '',
  });

  useEffect(() => {
    if (pendingEnrollCourse) {
      setEnrollCourseId(pendingEnrollCourse.id);
      setTab('student');
      setEntryRole('student');
    }
  }, [pendingEnrollCourse]);

  useEffect(() => {
    if (isAdmin) {
      setTab((prev) => (prev === 'student' && !pendingEnrollCourse ? 'admin' : prev));
    }
  }, [isAdmin, pendingEnrollCourse]);

  useEffect(() => {
    if (profile) {
      setProfileForm({
        displayName: profile.displayName || '',
        phone: profile.phone || '',
        businessName: profile.businessName || '',
      });
    }
  }, [profile]);

  const loadPortalData = useCallback(async () => {
    if (!user) return;
    setLoadingData(true);
    try {
      const [myEnr, myCerts, myInq, allAsg, allAnn] = await Promise.all([
        fetchMyEnrollments(user.uid),
        fetchMyCertificates(user.uid),
        fetchMyInquiries(user.uid),
        fetchCollectionPublic<AssignmentDoc>('assignments', 50),
        fetchCollectionPublic<AnnouncementDoc>('announcements', 20),
      ]);
      setEnrollments(myEnr);
      setCertificates(myCerts);
      setInquiries(myInq);
      setAssignments(allAsg);
      setAnnouncements(allAnn);
    } catch (err) {
      setNotice({ kind: 'err', text: getReadableFirebaseError(err) });
    } finally {
      setLoadingData(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      void loadPortalData();
    }
  }, [user, loadPortalData]);

  const handleEnrollSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!user || !profile) return;
    const course = ACADEMY_COURSES.find((c) => c.id === enrollCourseId);
    if (!course) return;
    setNotice(null);
    try {
      await createEnrollment({
        studentId: user.uid,
        studentName: profile.displayName,
        studentEmail: profile.email,
        courseId: course.id,
        courseTitle: course.title,
        level: enrollLevel,
        notes: enrollNotes,
      });
      setEnrollNotes('');
      onClearPendingCourse();
      setNotice({ kind: 'ok', text: `Enrollment request submitted for ${course.title}.` });
      await loadPortalData();
    } catch (err) {
      setNotice({ kind: 'err', text: getReadableFirebaseError(err) });
    }
  };

  const handleProfileSave = async (event: FormEvent) => {
    event.preventDefault();
    setNotice(null);
    try {
      await updateProfileDetails(profileForm);
      setNotice({ kind: 'ok', text: 'Profile updated successfully.' });
    } catch (err) {
      setNotice({ kind: 'err', text: getReadableFirebaseError(err) });
    }
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] bg-obsidian py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-6">
          <div>
            <button
              type="button"
              onClick={() => onBackHome('#top')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-gold"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Website
            </button>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-ivory">
              AS Creative Hub Portal
            </h1>
          </div>

          {user && (
            <div className="flex items-center gap-3">
              <div className="text-right text-xs">
                <p className="font-semibold text-ivory">{profile?.displayName || user.displayName}</p>
                <p className="text-muted">{user.email}</p>
              </div>
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-hairline bg-charcoal px-3.5 py-2 text-xs font-medium text-ivory hover:border-coral hover:text-coral"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Sign Out
              </button>
            </div>
          )}
        </div>

        {!authReady ? (
          <div className="py-20 text-center text-sm text-muted">Checking account session...</div>
        ) : !user ? (
          <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-hairline bg-charcoal p-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              Secure Account Access
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-ivory">
              Sign in to Student, Client, or Admin Portal
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Sign in with Google to track enrolled academy courses, certificates, project
              bookings, quotations, and invoices. Authorized administrators automatically unlock
              the Admin Console.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 text-left">
              <button
                type="button"
                onClick={() => setEntryRole('student')}
                className={`rounded-xl border p-4 transition-colors ${
                  entryRole === 'student'
                    ? 'border-cyan bg-academy-surface text-white'
                    : 'border-hairline bg-obsidian text-muted hover:text-ivory'
                }`}
              >
                <GraduationCap className="h-5 w-5 text-cyan" aria-hidden="true" />
                <p className="mt-2 font-semibold text-sm">Student Portal</p>
                <p className="mt-0.5 text-xs opacity-80">Courses, assignments &amp; certificates</p>
              </button>
              <button
                type="button"
                onClick={() => setEntryRole('client')}
                className={`rounded-xl border p-4 transition-colors ${
                  entryRole === 'client'
                    ? 'border-gold bg-[#16130d] text-ivory'
                    : 'border-hairline bg-obsidian text-muted hover:text-ivory'
                }`}
              >
                <Briefcase className="h-5 w-5 text-gold" aria-hidden="true" />
                <p className="mt-2 font-semibold text-sm">Client Dashboard</p>
                <p className="mt-0.5 text-xs opacity-80">Bookings, quotes &amp; invoices</p>
              </button>
            </div>

            {authError && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2 rounded-xl border border-coral/40 bg-[#1a0f12] p-3 text-left text-xs text-coral-soft"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="button"
              data-testid="google-signin-btn"
              onClick={() => {
                clearAuthError();
                void signInWithGoogle(entryRole);
              }}
              className="mt-7 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-[#070709] transition-colors hover:bg-gold-hover"
            >
              Continue with Google
            </button>

            <p className="mt-4 text-xs text-muted">
              Sign in with your verified Google account to access your dashboard.
            </p>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center gap-2 border-b border-hairline pb-4">
              <button
                type="button"
                onClick={() => setTab('student')}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  tab === 'student'
                    ? 'bg-electric text-white'
                    : 'bg-charcoal text-muted hover:text-ivory'
                }`}
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Student Portal
              </button>
              <button
                type="button"
                onClick={() => setTab('client')}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  tab === 'client'
                    ? 'bg-gold text-[#070709]'
                    : 'bg-charcoal text-muted hover:text-ivory'
                }`}
              >
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                Client Dashboard
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setTab('admin')}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                    tab === 'admin'
                      ? 'bg-coral text-[#070709]'
                      : 'bg-charcoal text-muted hover:text-ivory'
                  }`}
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Admin Dashboard
                </button>
              )}
            </div>

            {notice && (
              <div
                role="status"
                className={`rounded-xl border px-4 py-3 text-sm ${
                  notice.kind === 'ok'
                    ? 'border-cyan/40 bg-[#081a24] text-cyan'
                    : 'border-coral/40 bg-[#1a0f12] text-coral-soft'
                }`}
              >
                {notice.text}
              </div>
            )}

            {tab === 'admin' && isAdmin ? (
              <AdminDashboard
                adminEmail={user.email || ''}
                onPublicDataChanged={onPublicDataChanged}
              />
            ) : tab === 'student' ? (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-8">
                  <div className="rounded-2xl border border-academy-border bg-academy-surface p-6">
                    <h2 className="font-display text-xl font-bold text-white">
                      My Enrolled Courses
                    </h2>
                    {loadingData ? (
                      <p className="mt-4 text-sm text-silver/70">Loading enrollments...</p>
                    ) : enrollments.length === 0 ? (
                      <p className="mt-3 text-sm text-silver/75">
                        You have not registered for a course yet. Use the form on the right to
                        request enrollment in any of the 15 Academy tracks.
                      </p>
                    ) : (
                      <div className="mt-4 space-y-4">
                        {enrollments.map((enr) => (
                          <div
                            key={enr.id}
                            className="rounded-xl border border-academy-border bg-academy-bg p-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <h3 className="font-semibold text-white">{enr.courseTitle}</h3>
                              <span className="text-xs font-medium uppercase tracking-wide text-cyan">
                                {enr.status}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-silver/70">
                              Level: {enr.level} · Progress: {enr.progressPercent}%
                            </p>
                            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-academy-card">
                              <div
                                className="h-full bg-electric transition-all"
                                style={{ width: `${Math.min(100, Math.max(0, enr.progressPercent))}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="rounded-2xl border border-academy-border bg-academy-surface p-6">
                    <h2 className="font-display flex items-center gap-2 text-xl font-bold text-white">
                      <BookOpen className="h-5 w-5 text-cyan" />
                      Assignments, Materials &amp; Quizzes
                    </h2>
                    {assignments.length === 0 ? (
                      <p className="mt-3 text-sm text-silver/75">
                        No assignments or study materials have been posted yet.
                      </p>
                    ) : (
                      <div className="mt-4 space-y-3">
                        {assignments.map((item) => (
                          <div
                            key={item.id}
                            className="rounded-xl border border-academy-border bg-academy-bg p-4 text-sm"
                          >
                            <div className="flex flex-wrap justify-between gap-2">
                              <p className="font-semibold text-white">{item.title}</p>
                              <span className="text-xs capitalize text-cyan">{item.kind}</span>
                            </div>
                            <p className="mt-1 text-xs text-silver/70">
                              {item.courseTitle} {item.dueLabel ? `· Due: ${item.dueLabel}` : ''}
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-silver/85">
                              {item.description}
                            </p>
                            {item.resourceUrl && isSafeUrl(item.resourceUrl) && (
                              <a
                                href={item.resourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-2 inline-block text-xs font-medium text-electric-hover hover:text-cyan"
                              >
                                Open resource link →
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="rounded-2xl border border-academy-border bg-academy-surface p-6">
                    <h2 className="font-display flex items-center gap-2 text-xl font-bold text-white">
                      <BadgeCheck className="h-5 w-5 text-cyan" />
                      My Certificates
                    </h2>
                    {certificates.length === 0 ? (
                      <p className="mt-3 text-sm text-silver/75">
                        Issued certificates appear here upon course completion and admin
                        approval.
                      </p>
                    ) : (
                      <div className="mt-4 space-y-3">
                        {certificates.map((cert) => (
                          <div
                            key={cert.certId}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan/35 bg-academy-bg p-4 text-xs"
                          >
                            <div>
                              <p className="font-mono font-semibold text-cyan">{cert.certId}</p>
                              <p className="mt-0.5 text-sm text-white">{cert.courseTitle}</p>
                              <p className="text-silver/70">Issued {cert.issueDate}</p>
                            </div>
                            <span className="font-semibold uppercase text-cyan">{cert.status}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-6 lg:col-span-4">
                  <form
                    onSubmit={(e) => void handleEnrollSubmit(e)}
                    className="space-y-4 rounded-2xl border border-academy-border bg-academy-surface p-5"
                  >
                    <h3 className="font-display text-lg font-bold text-white">
                      Register for a Course
                    </h3>
                    <select
                      className="min-h-[42px] w-full rounded-md border border-academy-border bg-academy-bg px-3 text-sm text-white"
                      value={enrollCourseId}
                      onChange={(e) => setEnrollCourseId(e.target.value)}
                    >
                      {ACADEMY_COURSES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.number}. {c.title}
                        </option>
                      ))}
                    </select>
                    <select
                      className="min-h-[42px] w-full rounded-md border border-academy-border bg-academy-bg px-3 text-sm text-white"
                      value={enrollLevel}
                      onChange={(e) =>
                        setEnrollLevel(e.target.value as 'Beginner' | 'Intermediate' | 'Advanced')
                      }
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                    <textarea
                      rows={3}
                      placeholder="Goals or preferred batch timing (optional)"
                      value={enrollNotes}
                      onChange={(e) => setEnrollNotes(e.target.value)}
                      className="w-full rounded-md border border-academy-border bg-academy-bg px-3 py-2 text-sm text-white placeholder:text-silver/50"
                    />
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-electric px-4 py-2 text-sm font-semibold text-white hover:bg-electric-hover"
                    >
                      Submit Enrollment Request
                    </button>
                  </form>

                  <div className="rounded-2xl border border-academy-border bg-academy-surface p-5">
                    <h3 className="font-display text-lg font-bold text-white">Announcements</h3>
                    {announcements.length === 0 ? (
                      <p className="mt-2 text-xs text-silver/70">No announcements yet.</p>
                    ) : (
                      <div className="mt-3 space-y-3">
                        {announcements.map((a) => (
                          <div
                            key={a.id}
                            className="rounded-lg border border-academy-border bg-academy-bg p-3 text-xs"
                          >
                            <p className="font-semibold text-white">{a.title}</p>
                            <p className="mt-1 text-silver/80">{a.body}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-8">
                  <div className="rounded-2xl border border-hairline bg-charcoal p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="font-display text-xl font-bold text-ivory">
                        My Project Inquiries &amp; Bookings
                      </h2>
                      <button
                        type="button"
                        onClick={() => onBackHome('#contact')}
                        className="inline-flex min-h-[38px] items-center rounded-md bg-gold px-4 py-1.5 text-xs font-semibold text-[#070709]"
                      >
                        New Project Booking
                      </button>
                    </div>
                    {inquiries.length === 0 ? (
                      <p className="mt-4 text-sm text-muted">
                        No bookings linked to this account yet. Submit the project inquiry form
                        while signed in to track progress here.
                      </p>
                    ) : (
                      <div className="mt-5 space-y-4">
                        {inquiries.map((inq) => (
                          <div
                            key={inq.id}
                            className="rounded-xl border border-hairline bg-obsidian p-5 text-sm"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <p className="font-semibold text-ivory">{inq.service}</p>
                                <p className="mt-0.5 font-mono text-xs text-muted">{inq.id}</p>
                              </div>
                              <span className="text-xs font-semibold uppercase text-gold">
                                {inq.status.replace('_', ' ')}
                              </span>
                            </div>
                            <p className="mt-2.5 text-xs leading-relaxed text-muted">
                              {inq.description}
                            </p>
                            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-hairline pt-3 text-xs sm:grid-cols-3">
                              <div>
                                <span className="text-muted">Invoice</span>
                                <p className="mt-0.5 font-medium capitalize text-ivory">
                                  {inq.invoiceStatus}
                                </p>
                              </div>
                              <div>
                                <span className="text-muted">Payment</span>
                                <p className="mt-0.5 font-medium capitalize text-ivory">
                                  {inq.paymentStatus}
                                </p>
                              </div>
                              {inq.deadline && (
                                <div>
                                  <span className="text-muted">Deadline</span>
                                  <p className="mt-0.5 font-medium text-ivory">{inq.deadline}</p>
                                </div>
                              )}
                            </div>
                            {inq.quotationText && (
                              <p className="mt-3 rounded-lg border border-gold/30 bg-[#17140d] p-3 text-xs text-ivory/90">
                                <span className="font-semibold text-gold">Quotation: </span>
                                {inq.quotationText}
                              </p>
                            )}
                            {inq.deliveryNote && (
                              <p className="mt-2 rounded-lg border border-hairline bg-charcoal p-3 text-xs text-ivory/90">
                                <span className="font-semibold text-coral">Delivery Note: </span>
                                {inq.deliveryNote}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <form
                  onSubmit={(e) => void handleProfileSave(e)}
                  className="space-y-4 rounded-2xl border border-hairline bg-charcoal p-5 lg:col-span-4"
                >
                  <h3 className="font-display flex items-center gap-2 text-lg font-bold text-ivory">
                    <User className="h-4 w-4 text-gold" />
                    My Profile
                  </h3>
                  <input
                    required
                    placeholder="Display Name"
                    value={profileForm.displayName}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, displayName: e.target.value })
                    }
                    className="min-h-[42px] w-full rounded-md border border-hairline bg-obsidian px-3 text-sm text-ivory"
                  />
                  <input
                    placeholder="Phone / WhatsApp"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    className="min-h-[42px] w-full rounded-md border border-hairline bg-obsidian px-3 text-sm text-ivory"
                  />
                  <input
                    placeholder="Business / Brand Name"
                    value={profileForm.businessName}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, businessName: e.target.value })
                    }
                    className="min-h-[42px] w-full rounded-md border border-hairline bg-obsidian px-3 text-sm text-ivory"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-gold px-4 py-2 text-sm font-semibold text-[#070709] hover:bg-gold-hover"
                  >
                    Save Profile
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
