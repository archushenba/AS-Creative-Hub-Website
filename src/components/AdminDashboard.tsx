import {
  BadgeCheck,
  Database,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useCallback, useEffect, useState } from 'react';
import { serverTimestamp } from 'firebase/firestore/lite';
import {
  AnnouncementDoc,
  ArticleDoc,
  AssignmentDoc,
  CertificateDoc,
  CourseDoc,
  deleteAdminDoc,
  EnrollmentDoc,
  FaqDoc,
  fetchAdminCounts,
  fetchAllForAdmin,
  fetchSiteSettings,
  getReadableFirebaseError,
  InquiryDoc,
  MediaDoc,
  PackageDoc,
  PortfolioDoc,
  sanitizeDocId,
  saveAdminDoc,
  ServiceDoc,
  SiteSettingsDoc,
  TestimonialDoc,
  UserProfileDoc,
} from '../lib/firestoreApi';
import { ACADEMY_COURSES, COURSE_TRACKS } from '../utils/academyData';
import { PACKAGES, PORTFOLIO_CATEGORIES, SERVICE_CATEGORIES, SERVICES, STUDIO_INFO } from '../utils/studioData';
import { generateCertificateId } from '../utils/validation';
import { DEFAULT_FAQS } from './FaqSection';

type AdminTab =
  | 'overview'
  | 'content'
  | 'services'
  | 'portfolio'
  | 'courses'
  | 'categories'
  | 'students'
  | 'enrollments'
  | 'assignments'
  | 'certificates'
  | 'clients'
  | 'projects'
  | 'inquiries'
  | 'testimonials'
  | 'pricing'
  | 'resources'
  | 'media'
  | 'settings';

const ADMIN_TABS: { id: AdminTab; label: string; group: string }[] = [
  { id: 'overview', label: 'Overview', group: 'Core' },
  { id: 'content', label: 'Website Content', group: 'Core' },
  { id: 'settings', label: 'Website Settings', group: 'Core' },
  { id: 'services', label: 'Services', group: 'Studio' },
  { id: 'portfolio', label: 'Portfolio', group: 'Studio' },
  { id: 'pricing', label: 'Pricing & Packages', group: 'Studio' },
  { id: 'inquiries', label: 'Inquiries', group: 'Studio' },
  { id: 'projects', label: 'Projects', group: 'Studio' },
  { id: 'clients', label: 'Clients', group: 'Studio' },
  { id: 'courses', label: 'Courses', group: 'Academy' },
  { id: 'categories', label: 'Course Categories', group: 'Academy' },
  { id: 'students', label: 'Students', group: 'Academy' },
  { id: 'enrollments', label: 'Enrollments', group: 'Academy' },
  { id: 'assignments', label: 'Assignments', group: 'Academy' },
  { id: 'certificates', label: 'Certificates', group: 'Academy' },
  { id: 'testimonials', label: 'Testimonials', group: 'Content' },
  { id: 'resources', label: 'Blog & Resources', group: 'Content' },
  { id: 'media', label: 'Media Library', group: 'Content' },
];

interface AdminDashboardProps {
  adminEmail: string;
  onPublicDataChanged: () => void;
}

export function AdminDashboard({ adminEmail, onPublicDataChanged }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});

  // Data collections
  const [settings, setSettings] = useState<SiteSettingsDoc>({
    id: 'main',
    brandName: STUDIO_INFO.name,
    tagline: STUDIO_INFO.tagline,
    slogan: STUDIO_INFO.slogan,
    email: STUDIO_INFO.email,
    instagramHandle: STUDIO_INFO.instagramHandle,
    instagramUrl: STUDIO_INFO.instagramUrl,
    youtubeLabel: STUDIO_INFO.youtubeLabel,
    youtubeUrl: STUDIO_INFO.youtubeUrl,
    facebookLabel: STUDIO_INFO.facebookLabel,
    facebookUrl: STUDIO_INFO.facebookUrl,
    linkedinLabel: STUDIO_INFO.linkedinLabel,
    linkedinUrl: STUDIO_INFO.linkedinUrl,
    whatsappNumber: '',
    mission: '',
    vision: '',
    announcement: '',
  });
  const [services, setServices] = useState<(ServiceDoc & { id: string })[]>([]);
  const [portfolio, setPortfolio] = useState<(PortfolioDoc & { id: string })[]>([]);
  const [courses, setCourses] = useState<(CourseDoc & { id: string })[]>([]);
  const [users, setUsers] = useState<(UserProfileDoc & { id: string })[]>([]);
  const [enrollments, setEnrollments] = useState<(EnrollmentDoc & { id: string })[]>([]);
  const [assignments, setAssignments] = useState<(AssignmentDoc & { id: string })[]>([]);
  const [certificates, setCertificates] = useState<(CertificateDoc & { id: string })[]>([]);
  const [inquiries, setInquiries] = useState<(InquiryDoc & { id: string })[]>([]);
  const [testimonials, setTestimonials] = useState<(TestimonialDoc & { id: string })[]>([]);
  const [packages, setPackages] = useState<(PackageDoc & { id: string })[]>([]);
  const [articles, setArticles] = useState<(ArticleDoc & { id: string })[]>([]);
  const [media, setMedia] = useState<(MediaDoc & { id: string })[]>([]);
  const [faqs, setFaqs] = useState<(FaqDoc & { id: string })[]>([]);
  const [announcements, setAnnouncements] = useState<(AnnouncementDoc & { id: string })[]>([]);

  // Inline create forms
  const [newService, setNewService] = useState({
    number: '17',
    title: '',
    category: 'Design & Identity',
    summary: '',
    deliverables: '',
    startingPrice: '',
  });
  const [newPortfolio, setNewPortfolio] = useState({
    title: '',
    client: '',
    category: 'Branding',
    year: String(new Date().getFullYear()),
    role: '',
    summary: '',
    imageUrl: '',
    beforeImageUrl: '',
    videoUrl: '',
  });
  const [newCourse, setNewCourse] = useState({
    id: '',
    number: '16',
    title: '',
    track: 'Creative',
    description: '',
    duration: '',
    fees: '',
    schedule: '',
    mode: 'Online / Guided',
  });
  const [newAssignment, setNewAssignment] = useState({
    courseId: ACADEMY_COURSES[0]?.id || 'freelancing',
    courseTitle: ACADEMY_COURSES[0]?.title || 'Freelancing',
    title: '',
    description: '',
    kind: 'assignment' as 'assignment' | 'material' | 'quiz',
    dueLabel: '',
    resourceUrl: '',
  });
  const [newCert, setNewCert] = useState({
    certId: generateCertificateId(),
    studentId: '',
    studentName: '',
    courseId: ACADEMY_COURSES[0]?.id || 'freelancing',
    courseTitle: ACADEMY_COURSES[0]?.title || 'Freelancing',
    issueDate: new Date().toISOString().slice(0, 10),
  });
  const [newTestimonial, setNewTestimonial] = useState({
    author: '',
    role: '',
    organization: '',
    kind: 'client' as 'client' | 'student',
    quote: '',
    approved: false,
  });
  const [newPackage, setNewPackage] = useState({
    name: '',
    category: 'Branding',
    tagline: '',
    priceLabel: '',
    turnaround: '',
    highlightsText: '',
    servicePreset: '',
    recommended: false,
  });
  const [newArticle, setNewArticle] = useState({
    title: '',
    category: 'Design Tips',
    summary: '',
    body: '',
    readTime: '5 min read',
    author: 'AS Creative Hub',
    downloadLabel: '',
    downloadUrl: '',
    published: true,
  });
  const [newMedia, setNewMedia] = useState({
    title: '',
    url: '',
    alt: '',
    mediaType: 'image' as 'image' | 'video',
    category: 'Portfolio',
  });
  const [newFaq, setNewFaq] = useState({
    question: '',
    answer: '',
    category: 'General',
  });
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    body: '',
  });
  const [editingInquiry, setEditingInquiry] = useState<InquiryDoc | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ col: string; id: string; label: string } | null>(null);

  const notify = (kind: 'ok' | 'err', text: string) => {
    setFeedback({ kind, text });
  };

  const loadTabData = useCallback(async (tab: AdminTab) => {
    setBusy(true);
    setFeedback(null);
    try {
      if (tab === 'overview') {
        setCounts(await fetchAdminCounts());
      } else if (tab === 'content' || tab === 'settings') {
        const s = await fetchSiteSettings();
        if (s) setSettings((prev) => ({ ...prev, ...s }));
        if (tab === 'content') {
          setFaqs(await fetchAllForAdmin<FaqDoc>('faqs'));
          setAnnouncements(await fetchAllForAdmin<AnnouncementDoc>('announcements'));
        }
      } else if (tab === 'services') {
        setServices(await fetchAllForAdmin<ServiceDoc>('services'));
      } else if (tab === 'portfolio') {
        setPortfolio(await fetchAllForAdmin<PortfolioDoc>('portfolio'));
      } else if (tab === 'courses' || tab === 'categories') {
        setCourses(await fetchAllForAdmin<CourseDoc>('courses'));
      } else if (tab === 'students' || tab === 'clients') {
        setUsers(await fetchAllForAdmin<UserProfileDoc>('users'));
      } else if (tab === 'enrollments') {
        setEnrollments(await fetchAllForAdmin<EnrollmentDoc>('enrollments'));
      } else if (tab === 'assignments') {
        setAssignments(await fetchAllForAdmin<AssignmentDoc>('assignments'));
      } else if (tab === 'certificates') {
        setCertificates(await fetchAllForAdmin<CertificateDoc>('certificates'));
        setUsers(await fetchAllForAdmin<UserProfileDoc>('users'));
      } else if (tab === 'inquiries' || tab === 'projects') {
        setInquiries(await fetchAllForAdmin<InquiryDoc>('inquiries'));
      } else if (tab === 'testimonials') {
        setTestimonials(await fetchAllForAdmin<TestimonialDoc>('testimonials'));
      } else if (tab === 'pricing') {
        setPackages(await fetchAllForAdmin<PackageDoc>('packages'));
      } else if (tab === 'resources') {
        setArticles(await fetchAllForAdmin<ArticleDoc>('articles'));
      } else if (tab === 'media') {
        setMedia(await fetchAllForAdmin<MediaDoc>('media'));
      }
    } catch (err) {
      notify('err', getReadableFirebaseError(err));
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    void loadTabData(activeTab);
  }, [activeTab, loadTabData]);

  const handleSaveSettings = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    try {
      await saveAdminDoc(
        'settings',
        'main',
        {
          brandName: settings.brandName.trim().slice(0, 80),
          tagline: settings.tagline.trim().slice(0, 80),
          slogan: settings.slogan.trim().slice(0, 120),
          email: settings.email.trim().slice(0, 160),
          instagramHandle: (settings.instagramHandle ?? '').trim().slice(0, 80),
          instagramUrl: (settings.instagramUrl ?? '').trim().slice(0, 500),
          youtubeLabel: (settings.youtubeLabel ?? '').trim().slice(0, 80),
          youtubeUrl: (settings.youtubeUrl ?? '').trim().slice(0, 500),
          facebookLabel: (settings.facebookLabel ?? '').trim().slice(0, 80),
          facebookUrl: (settings.facebookUrl ?? '').trim().slice(0, 500),
          linkedinLabel: (settings.linkedinLabel ?? '').trim().slice(0, 80),
          linkedinUrl: (settings.linkedinUrl ?? '').trim().slice(0, 500),
          whatsappNumber: (settings.whatsappNumber ?? '').replace(/\D/g, '').slice(0, 20),
          mission: (settings.mission ?? '').trim().slice(0, 600),
          vision: (settings.vision ?? '').trim().slice(0, 600),
          announcement: (settings.announcement ?? '').trim().slice(0, 300),
          updatedAt: serverTimestamp(),
        },
        true,
      );
      notify('ok', 'Website settings saved and published.');
      onPublicDataChanged();
    } catch (err) {
      notify('err', getReadableFirebaseError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSeedDefaults = async (kind: 'services' | 'courses' | 'packages' | 'faqs') => {
    setBusy(true);
    try {
      if (kind === 'services') {
        for (const s of SERVICES) {
          await saveAdminDoc(
            'services',
            s.id,
            {
              number: s.number,
              title: s.title,
              category: s.category,
              summary: s.summary,
              deliverables: s.deliverables,
              updatedAt: serverTimestamp(),
            },
            true,
          );
        }
        notify('ok', `Synced ${SERVICES.length} default services to Firestore.`);
      } else if (kind === 'courses') {
        for (const c of ACADEMY_COURSES) {
          await saveAdminDoc(
            'courses',
            c.id,
            {
              number: c.number,
              title: c.title,
              track: c.track,
              description: c.description,
              level: 'All Levels',
              updatedAt: serverTimestamp(),
            },
            true,
          );
        }
        notify('ok', `Synced ${ACADEMY_COURSES.length} official courses to Firestore.`);
      } else if (kind === 'packages') {
        for (const p of PACKAGES) {
          await saveAdminDoc(
            'packages',
            p.id,
            {
              name: p.name,
              category: p.servicePreset,
              tagline: p.tagline,
              priceLabel: p.priceLabel,
              turnaround: p.turnaround,
              highlightsText: p.highlights.join('\n'),
              servicePreset: p.servicePreset,
              recommended: Boolean(p.recommended),
              updatedAt: serverTimestamp(),
            },
            true,
          );
        }
        notify('ok', `Synced ${PACKAGES.length} starting packages.`);
      } else {
        for (const f of DEFAULT_FAQS) {
          await saveAdminDoc(
            'faqs',
            f.id,
            {
              question: f.question,
              answer: f.answer,
              category: f.category,
              updatedAt: serverTimestamp(),
            },
            true,
          );
        }
        notify('ok', `Synced ${DEFAULT_FAQS.length} default FAQs.`);
      }
      onPublicDataChanged();
      await loadTabData(activeTab);
    } catch (err) {
      notify('err', getReadableFirebaseError(err));
    } finally {
      setBusy(false);
    }
  };

  const executeDelete = async () => {
    if (!confirmDelete) return;
    setBusy(true);
    try {
      await deleteAdminDoc(confirmDelete.col, confirmDelete.id);
      notify('ok', `Deleted ${confirmDelete.label}.`);
      setConfirmDelete(null);
      onPublicDataChanged();
      await loadTabData(activeTab);
    } catch (err) {
      notify('err', getReadableFirebaseError(err));
    } finally {
      setBusy(false);
    }
  };

  const inputCls =
    'min-h-[40px] w-full rounded-md border border-hairline bg-obsidian px-3 py-2 text-sm text-ivory placeholder:text-muted/60 focus:border-gold focus:outline-none';
  const btnGold =
    'inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md bg-gold px-4 py-2 text-xs font-semibold text-[#070709] hover:bg-gold-hover disabled:opacity-50';
  const btnGhost =
    'inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-md border border-hairline bg-obsidian px-3 py-1.5 text-xs font-medium text-ivory hover:border-gold hover:text-gold disabled:opacity-50';

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <aside className="rounded-2xl border border-hairline bg-charcoal p-4 lg:col-span-3">
        <div className="border-b border-hairline pb-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
            Admin Console
          </p>
          <p className="mt-1 truncate text-xs text-muted">{adminEmail}</p>
        </div>

        <nav
          aria-label="Admin dashboard sections"
          className="mt-4 flex flex-wrap gap-1.5 lg:flex-col lg:gap-1"
        >
          {ADMIN_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex min-h-[38px] items-center justify-between rounded-md px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                  active
                    ? 'bg-gold text-[#070709]'
                    : 'text-muted hover:bg-surface hover:text-ivory'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="min-w-0 space-y-5 lg:col-span-9">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-hairline bg-charcoal px-5 py-4">
          <h3 className="font-display text-xl font-bold text-ivory">
            {ADMIN_TABS.find((t) => t.id === activeTab)?.label}
          </h3>
          <button type="button" onClick={() => void loadTabData(activeTab)} className={btnGhost}>
            <RefreshCw className={`h-3.5 w-3.5 ${busy ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {feedback && (
          <div
            role="status"
            className={`rounded-xl border px-4 py-3 text-sm ${
              feedback.kind === 'ok'
                ? 'border-gold/40 bg-[#17140d] text-gold'
                : 'border-coral/40 bg-[#1a0f12] text-coral-soft'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                ['Registered Users', counts.users ?? 0],
                ['Services', counts.services ?? 0],
                ['Portfolio Items', counts.portfolio ?? 0],
                ['Courses (DB)', counts.courses ?? 0],
                ['Enrollments', counts.enrollments ?? 0],
                ['Inquiries', counts.inquiries ?? 0],
                ['Certificates', counts.certificates ?? 0],
                ['Articles', counts.articles ?? 0],
                ['Testimonials', counts.testimonials ?? 0],
              ].map(([label, val]) => (
                <div
                  key={String(label)}
                  className="rounded-xl border border-hairline bg-charcoal p-5"
                >
                  <p className="text-xs text-muted">{label}</p>
                  <p className="font-display mt-2 tabular-nums text-2xl font-bold text-ivory">
                    {val}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-hairline bg-charcoal p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-gold">
                <Database className="h-4 w-4" />
                One-Click Default Catalog Sync (Optional)
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                The public website displays bundled defaults until you override them in Firestore.
                Click below to populate editable copies when you are ready to customize.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button type="button" disabled={busy} onClick={() => void handleSeedDefaults('services')} className={btnGhost}>
                  Sync 16 Services
                </button>
                <button type="button" disabled={busy} onClick={() => void handleSeedDefaults('courses')} className={btnGhost}>
                  Sync 15 Courses
                </button>
                <button type="button" disabled={busy} onClick={() => void handleSeedDefaults('packages')} className={btnGhost}>
                  Sync Pricing Packages
                </button>
                <button type="button" disabled={busy} onClick={() => void handleSeedDefaults('faqs')} className={btnGhost}>
                  Sync Default FAQs
                </button>
              </div>
            </div>
          </div>
        )}

        {(activeTab === 'settings' || activeTab === 'content') && (
          <div className="space-y-6">
            <form
              onSubmit={(e) => void handleSaveSettings(e)}
              className="space-y-4 rounded-2xl border border-hairline bg-charcoal p-5"
            >
              <p className="text-sm font-semibold text-gold">
                {activeTab === 'settings' ? 'Brand & Contact Settings' : 'Homepage Copy & Vision'}
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input className={inputCls} placeholder="Business Name" value={settings.brandName} onChange={(e) => setSettings({ ...settings, brandName: e.target.value })} required />
                <input className={inputCls} placeholder="Tagline" value={settings.tagline} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} required />
                <input className={inputCls} placeholder="Slogan" value={settings.slogan} onChange={(e) => setSettings({ ...settings, slogan: e.target.value })} required />
                <input className={inputCls} placeholder="Contact Email" type="email" value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} required />
                <input className={inputCls} placeholder="Instagram Handle (@as_creative_hub88)" value={settings.instagramHandle ?? ''} onChange={(e) => setSettings({ ...settings, instagramHandle: e.target.value })} />
                <input className={inputCls} type="url" placeholder="Instagram URL (https://...)" value={settings.instagramUrl ?? ''} onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })} />
                <input className={inputCls} placeholder="YouTube Label (@ASCreativeHub-s7k)" value={settings.youtubeLabel ?? ''} onChange={(e) => setSettings({ ...settings, youtubeLabel: e.target.value })} />
                <input className={inputCls} type="url" placeholder="YouTube URL (https://...)" value={settings.youtubeUrl ?? ''} onChange={(e) => setSettings({ ...settings, youtubeUrl: e.target.value })} />
                <input className={inputCls} placeholder="Facebook Label" value={settings.facebookLabel ?? ''} onChange={(e) => setSettings({ ...settings, facebookLabel: e.target.value })} />
                <input className={inputCls} type="url" placeholder="Facebook URL (https://...)" value={settings.facebookUrl ?? ''} onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })} />
                <input className={inputCls} placeholder="LinkedIn Label" value={settings.linkedinLabel ?? ''} onChange={(e) => setSettings({ ...settings, linkedinLabel: e.target.value })} />
                <input className={inputCls} type="url" placeholder="LinkedIn URL (https://...)" value={settings.linkedinUrl ?? ''} onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })} />
                <input className={inputCls} placeholder="WhatsApp Number (digits, e.g. 91XXXXXXXXXX)" value={settings.whatsappNumber ?? ''} onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })} />
                <input className={inputCls} placeholder="Announcement Banner (optional)" value={settings.announcement ?? ''} onChange={(e) => setSettings({ ...settings, announcement: e.target.value })} />
              </div>
              <textarea className={inputCls} rows={2} placeholder="Mission statement" value={settings.mission ?? ''} onChange={(e) => setSettings({ ...settings, mission: e.target.value })} />
              <textarea className={inputCls} rows={2} placeholder="Vision statement" value={settings.vision ?? ''} onChange={(e) => setSettings({ ...settings, vision: e.target.value })} />
              <button type="submit" disabled={busy} className={btnGold}>
                <Save className="h-4 w-4" /> Save Settings
              </button>
            </form>

            {activeTab === 'content' && (
              <>
                <div className="rounded-2xl border border-hairline bg-charcoal p-5">
                  <h4 className="text-sm font-semibold text-gold">Manage FAQs</h4>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setBusy(true);
                      try {
                        await saveAdminDoc(
                          'faqs',
                          sanitizeDocId('faq'),
                          { ...newFaq, updatedAt: serverTimestamp() },
                          true,
                        );
                        setNewFaq({ question: '', answer: '', category: 'General' });
                        notify('ok', 'FAQ added.');
                        onPublicDataChanged();
                        await loadTabData('content');
                      } catch (err) {
                        notify('err', getReadableFirebaseError(err));
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2"
                  >
                    <input className={inputCls} required minLength={5} placeholder="Question" value={newFaq.question} onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })} />
                    <input className={inputCls} required minLength={2} placeholder="Category" value={newFaq.category} onChange={(e) => setNewFaq({ ...newFaq, category: e.target.value })} />
                    <textarea className={`${inputCls} sm:col-span-2`} rows={2} required minLength={5} placeholder="Answer" value={newFaq.answer} onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })} />
                    <div>
                      <button type="submit" disabled={busy} className={btnGold}><Plus className="h-3.5 w-3.5" /> Add FAQ</button>
                    </div>
                  </form>
                  <div className="mt-4 space-y-2">
                    {faqs.map((f) => (
                      <div key={f.id} className="flex items-start justify-between gap-3 rounded-lg border border-hairline bg-obsidian p-3 text-xs">
                        <div>
                          <p className="font-semibold text-ivory">{f.question}</p>
                          <p className="mt-1 text-muted">{f.answer}</p>
                        </div>
                        <button type="button" onClick={() => setConfirmDelete({ col: 'faqs', id: f.id, label: f.question })} className="text-coral hover:text-coral-soft">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-hairline bg-charcoal p-5">
                  <h4 className="text-sm font-semibold text-cyan">Student Portal Announcements</h4>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setBusy(true);
                      try {
                        await saveAdminDoc(
                          'announcements',
                          sanitizeDocId('ann'),
                          { ...newAnnouncement, createdAt: serverTimestamp() },
                          true,
                        );
                        setNewAnnouncement({ title: '', body: '' });
                        notify('ok', 'Announcement posted.');
                        await loadTabData('content');
                      } catch (err) {
                        notify('err', getReadableFirebaseError(err));
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="mt-3 space-y-3"
                  >
                    <input className={inputCls} required minLength={2} placeholder="Announcement title" value={newAnnouncement.title} onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })} />
                    <textarea className={inputCls} rows={2} required minLength={5} placeholder="Details for students" value={newAnnouncement.body} onChange={(e) => setNewAnnouncement({ ...newAnnouncement, body: e.target.value })} />
                    <button type="submit" disabled={busy} className={btnGold}><Plus className="h-3.5 w-3.5" /> Post Announcement</button>
                  </form>
                  <div className="mt-4 space-y-2">
                    {announcements.map((a) => (
                      <div key={a.id} className="flex items-start justify-between gap-3 rounded-lg border border-hairline bg-obsidian p-3 text-xs">
                        <div>
                          <p className="font-semibold text-ivory">{a.title}</p>
                          <p className="mt-1 text-muted">{a.body}</p>
                        </div>
                        <button type="button" onClick={() => setConfirmDelete({ col: 'announcements', id: a.id, label: a.title })} className="text-coral">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === 'services' && (
          <div className="space-y-5">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  const id = sanitizeDocId('svc');
                  await saveAdminDoc(
                    'services',
                    id,
                    { ...newService, updatedAt: serverTimestamp() },
                    true,
                  );
                  setNewService({ number: String(services.length + 2), title: '', category: 'Design & Identity', summary: '', deliverables: '', startingPrice: '' });
                  notify('ok', 'Service saved.');
                  onPublicDataChanged();
                  await loadTabData('services');
                } catch (err) {
                  notify('err', getReadableFirebaseError(err));
                } finally {
                  setBusy(false);
                }
              }}
              className="grid grid-cols-1 gap-3 rounded-2xl border border-hairline bg-charcoal p-5 sm:grid-cols-2"
            >
              <input className={inputCls} required placeholder="Number (e.g. 17)" value={newService.number} onChange={(e) => setNewService({ ...newService, number: e.target.value })} />
              <select className={inputCls} value={newService.category} onChange={(e) => setNewService({ ...newService, category: e.target.value })}>
                {SERVICE_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <input className={inputCls} required minLength={2} placeholder="Service Title" value={newService.title} onChange={(e) => setNewService({ ...newService, title: e.target.value })} />
              <input className={inputCls} placeholder="Starting Price (optional)" value={newService.startingPrice} onChange={(e) => setNewService({ ...newService, startingPrice: e.target.value })} />
              <input className={`${inputCls} sm:col-span-2`} required minLength={5} placeholder="Summary" value={newService.summary} onChange={(e) => setNewService({ ...newService, summary: e.target.value })} />
              <input className={`${inputCls} sm:col-span-2`} required minLength={2} placeholder="Deliverables" value={newService.deliverables} onChange={(e) => setNewService({ ...newService, deliverables: e.target.value })} />
              <div>
                <button type="submit" disabled={busy} className={btnGold}><Plus className="h-3.5 w-3.5" /> Add Service</button>
              </div>
            </form>

            <div className="space-y-2">
              {services.length === 0 ? (
                <p className="rounded-xl border border-hairline bg-charcoal p-5 text-xs text-muted">
                  No custom service records in Firestore yet. Public site uses the 16 default services. Use Overview → Sync 16 Services to edit them here.
                </p>
              ) : (
                services.map((s) => (
                  <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-charcoal p-4 text-xs">
                    <div>
                      <p className="font-semibold text-ivory">{s.number}. {s.title}</p>
                      <p className="text-muted">{s.category} · {s.startingPrice || 'Quote on request'}</p>
                    </div>
                    <button type="button" onClick={() => setConfirmDelete({ col: 'services', id: s.id, label: s.title })} className="text-coral"><Trash2 className="h-4 w-4" /></button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="space-y-5">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  await saveAdminDoc(
                    'portfolio',
                    sanitizeDocId('pf'),
                    { ...newPortfolio, updatedAt: serverTimestamp() },
                    true,
                  );
                  setNewPortfolio({ title: '', client: '', category: 'Branding', year: String(new Date().getFullYear()), role: '', summary: '', imageUrl: '', beforeImageUrl: '', videoUrl: '' });
                  notify('ok', 'Portfolio item added.');
                  onPublicDataChanged();
                  await loadTabData('portfolio');
                } catch (err) {
                  notify('err', getReadableFirebaseError(err));
                } finally {
                  setBusy(false);
                }
              }}
              className="grid grid-cols-1 gap-3 rounded-2xl border border-hairline bg-charcoal p-5 sm:grid-cols-2"
            >
              <input className={inputCls} required minLength={2} placeholder="Project Title" value={newPortfolio.title} onChange={(e) => setNewPortfolio({ ...newPortfolio, title: e.target.value })} />
              <input className={inputCls} placeholder="Client Name" value={newPortfolio.client} onChange={(e) => setNewPortfolio({ ...newPortfolio, client: e.target.value })} />
              <select className={inputCls} value={newPortfolio.category} onChange={(e) => setNewPortfolio({ ...newPortfolio, category: e.target.value })}>
                {PORTFOLIO_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <input className={inputCls} required placeholder="Year (e.g. 2026)" value={newPortfolio.year} onChange={(e) => setNewPortfolio({ ...newPortfolio, year: e.target.value })} />
              <input className={inputCls} placeholder="Role / Deliverables" value={newPortfolio.role} onChange={(e) => setNewPortfolio({ ...newPortfolio, role: e.target.value })} />
              <input className={inputCls} placeholder="Image URL (https://...)" value={newPortfolio.imageUrl} onChange={(e) => setNewPortfolio({ ...newPortfolio, imageUrl: e.target.value })} />
              <input className={inputCls} placeholder="Before Image URL (optional compare)" value={newPortfolio.beforeImageUrl} onChange={(e) => setNewPortfolio({ ...newPortfolio, beforeImageUrl: e.target.value })} />
              <input className={inputCls} placeholder="Video URL (optional https://...)" value={newPortfolio.videoUrl} onChange={(e) => setNewPortfolio({ ...newPortfolio, videoUrl: e.target.value })} />
              <textarea className={`${inputCls} sm:col-span-2`} rows={2} required minLength={5} placeholder="Summary" value={newPortfolio.summary} onChange={(e) => setNewPortfolio({ ...newPortfolio, summary: e.target.value })} />
              <div>
                <button type="submit" disabled={busy} className={btnGold}><Plus className="h-3.5 w-3.5" /> Add Portfolio Project</button>
              </div>
            </form>

            <div className="space-y-2">
              {portfolio.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-charcoal p-4 text-xs">
                  <div>
                    <p className="font-semibold text-ivory">{p.title}</p>
                    <p className="text-muted">{p.category} · {p.year} · {p.client || 'Studio'}</p>
                  </div>
                  <button type="button" onClick={() => setConfirmDelete({ col: 'portfolio', id: p.id, label: p.title })} className="text-coral"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {(activeTab === 'courses' || activeTab === 'categories') && (
          <div className="space-y-5">
            {activeTab === 'categories' && (
              <div className="rounded-2xl border border-hairline bg-charcoal p-5">
                <p className="text-sm font-semibold text-cyan">Official Academy Tracks</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {COURSE_TRACKS.map((track) => (
                    <span key={track} className="rounded-md border border-academy-border bg-academy-bg px-3 py-1.5 text-xs text-white">
                      {track}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  const id = newCourse.id.trim() || sanitizeDocId('crs');
                  await saveAdminDoc(
                    'courses',
                    id,
                    {
                      number: newCourse.number,
                      title: newCourse.title,
                      track: newCourse.track,
                      description: newCourse.description,
                      duration: newCourse.duration,
                      fees: newCourse.fees,
                      schedule: newCourse.schedule,
                      mode: newCourse.mode,
                      updatedAt: serverTimestamp(),
                    },
                    true,
                  );
                  notify('ok', 'Course metadata saved.');
                  onPublicDataChanged();
                  await loadTabData('courses');
                } catch (err) {
                  notify('err', getReadableFirebaseError(err));
                } finally {
                  setBusy(false);
                }
              }}
              className="grid grid-cols-1 gap-3 rounded-2xl border border-hairline bg-charcoal p-5 sm:grid-cols-2"
            >
              <select
                className={inputCls}
                value={newCourse.id}
                onChange={(e) => {
                  const picked = ACADEMY_COURSES.find((c) => c.id === e.target.value);
                  if (picked) {
                    setNewCourse({
                      ...newCourse,
                      id: picked.id,
                      number: picked.number,
                      title: picked.title,
                      track: picked.track,
                      description: picked.description,
                    });
                  } else {
                    setNewCourse({ ...newCourse, id: '' });
                  }
                }}
              >
                <option value="">Override existing course or create new...</option>
                {ACADEMY_COURSES.map((c) => (
                  <option key={c.id} value={c.id}>{c.number}. {c.title}</option>
                ))}
              </select>
              <input className={inputCls} required placeholder="Course Number" value={newCourse.number} onChange={(e) => setNewCourse({ ...newCourse, number: e.target.value })} />
              <input className={inputCls} required minLength={2} placeholder="Course Title" value={newCourse.title} onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })} />
              <input className={inputCls} required placeholder="Track" value={newCourse.track} onChange={(e) => setNewCourse({ ...newCourse, track: e.target.value })} />
              <input className={inputCls} placeholder="Duration (leave blank if TBA)" value={newCourse.duration} onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })} />
              <input className={inputCls} placeholder="Fees (leave blank for Contact)" value={newCourse.fees} onChange={(e) => setNewCourse({ ...newCourse, fees: e.target.value })} />
              <input className={inputCls} placeholder="Schedule (e.g. Weekends)" value={newCourse.schedule} onChange={(e) => setNewCourse({ ...newCourse, schedule: e.target.value })} />
              <input className={inputCls} placeholder="Mode (e.g. Online / Live)" value={newCourse.mode} onChange={(e) => setNewCourse({ ...newCourse, mode: e.target.value })} />
              <textarea className={`${inputCls} sm:col-span-2`} rows={2} required minLength={5} placeholder="Course Description" value={newCourse.description} onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })} />
              <div>
                <button type="submit" disabled={busy} className={btnGold}><Save className="h-3.5 w-3.5" /> Save Course Metadata</button>
              </div>
            </form>

            <div className="space-y-2">
              {courses.map((c) => (
                <div key={c.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-charcoal p-4 text-xs">
                  <div>
                    <p className="font-semibold text-ivory">{c.number}. {c.title}</p>
                    <p className="text-muted">Fees: {c.fees || 'TBA'} · Duration: {c.duration || 'TBA'} · Schedule: {c.schedule || 'TBA'}</p>
                  </div>
                  <button type="button" onClick={() => setConfirmDelete({ col: 'courses', id: c.id, label: c.title })} className="text-coral"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {(activeTab === 'students' || activeTab === 'clients') && (
          <div className="space-y-2">
            {users.filter((u) => (activeTab === 'students' ? u.role === 'student' : u.role === 'client')).length === 0 ? (
              <p className="rounded-xl border border-hairline bg-charcoal p-5 text-xs text-muted">
                No {activeTab} registered yet. Users appear here automatically once they sign in with Google.
              </p>
            ) : (
              users
                .filter((u) => (activeTab === 'students' ? u.role === 'student' : u.role === 'client'))
                .map((u) => (
                  <div key={u.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-charcoal p-4 text-xs">
                    <div>
                      <p className="font-semibold text-ivory">{u.displayName}</p>
                      <p className="text-muted">{u.email} {u.phone ? `· ${u.phone}` : ''} {u.businessName ? `· ${u.businessName}` : ''}</p>
                    </div>
                    <span className="font-mono text-[11px] text-gold">{u.uid.slice(0, 10)}...</span>
                  </div>
                ))
            )}
          </div>
        )}

        {activeTab === 'enrollments' && (
          <div className="space-y-3">
            {enrollments.length === 0 ? (
              <p className="rounded-xl border border-hairline bg-charcoal p-5 text-xs text-muted">
                No student enrollments submitted yet.
              </p>
            ) : (
              enrollments.map((enr) => (
                <div key={enr.id} className="space-y-3 rounded-xl border border-hairline bg-charcoal p-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-ivory">{enr.courseTitle}</p>
                      <p className="text-muted">{enr.studentName} · {enr.studentEmail} · {enr.level}</p>
                    </div>
                    <button type="button" onClick={() => setConfirmDelete({ col: 'enrollments', id: enr.id, label: enr.courseTitle })} className="text-coral"><Trash2 className="h-4 w-4" /></button>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <select
                      className="rounded border border-hairline bg-obsidian px-2 py-1 text-ivory"
                      value={enr.status}
                      onChange={async (e) => {
                        setBusy(true);
                        try {
                          await saveAdminDoc(
                            'enrollments',
                            enr.id,
                            {
                              studentId: enr.studentId,
                              studentName: enr.studentName,
                              studentEmail: enr.studentEmail,
                              courseId: enr.courseId,
                              courseTitle: enr.courseTitle,
                              level: enr.level,
                              status: e.target.value,
                              progressPercent: enr.progressPercent,
                              createdAt: enr.createdAt,
                              updatedAt: serverTimestamp(),
                              ...(enr.notes ? { notes: enr.notes } : {}),
                            },
                            false,
                          );
                          notify('ok', 'Enrollment status updated.');
                          await loadTabData('enrollments');
                        } catch (err) {
                          notify('err', getReadableFirebaseError(err));
                        } finally {
                          setBusy(false);
                        }
                      }}
                    >
                      <option value="pending">pending</option>
                      <option value="active">active</option>
                      <option value="completed">completed</option>
                      <option value="withdrawn">withdrawn</option>
                    </select>
                    <label className="flex items-center gap-2 text-muted">
                      Progress: {enr.progressPercent}%
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        defaultValue={enr.progressPercent}
                        onMouseUp={async (e) => {
                          const val = Math.round(Number((e.target as HTMLInputElement).value));
                          try {
                            await saveAdminDoc(
                              'enrollments',
                              enr.id,
                              {
                                studentId: enr.studentId,
                                studentName: enr.studentName,
                                studentEmail: enr.studentEmail,
                                courseId: enr.courseId,
                                courseTitle: enr.courseTitle,
                                level: enr.level,
                                status: enr.status,
                                progressPercent: val,
                                createdAt: enr.createdAt,
                                updatedAt: serverTimestamp(),
                                ...(enr.notes ? { notes: enr.notes } : {}),
                              },
                              false,
                            );
                            await loadTabData('enrollments');
                          } catch (err) {
                            notify('err', getReadableFirebaseError(err));
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'assignments' && (
          <div className="space-y-5">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  await saveAdminDoc(
                    'assignments',
                    sanitizeDocId('asg'),
                    {
                      courseId: newAssignment.courseId,
                      courseTitle: newAssignment.courseTitle,
                      title: newAssignment.title,
                      description: newAssignment.description,
                      kind: newAssignment.kind,
                      dueLabel: newAssignment.dueLabel,
                      resourceUrl: newAssignment.resourceUrl,
                      createdAt: serverTimestamp(),
                    },
                    true,
                  );
                  setNewAssignment({ ...newAssignment, title: '', description: '', dueLabel: '', resourceUrl: '' });
                  notify('ok', 'Learning item added.');
                  await loadTabData('assignments');
                } catch (err) {
                  notify('err', getReadableFirebaseError(err));
                } finally {
                  setBusy(false);
                }
              }}
              className="grid grid-cols-1 gap-3 rounded-2xl border border-hairline bg-charcoal p-5 sm:grid-cols-2"
            >
              <select
                className={inputCls}
                value={newAssignment.courseId}
                onChange={(e) => {
                  const found = ACADEMY_COURSES.find((c) => c.id === e.target.value);
                  setNewAssignment({ ...newAssignment, courseId: e.target.value, courseTitle: found?.title || e.target.value });
                }}
              >
                {ACADEMY_COURSES.map((c) => (
                  <option key={c.id} value={c.id}>{c.number}. {c.title}</option>
                ))}
              </select>
              <select className={inputCls} value={newAssignment.kind} onChange={(e) => setNewAssignment({ ...newAssignment, kind: e.target.value as 'assignment' | 'material' | 'quiz' })}>
                <option value="assignment">Assignment</option>
                <option value="material">Study Material</option>
                <option value="quiz">Quiz / Assessment</option>
              </select>
              <input className={inputCls} required minLength={2} placeholder="Title" value={newAssignment.title} onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })} />
              <input className={inputCls} placeholder="Due date / label (optional)" value={newAssignment.dueLabel} onChange={(e) => setNewAssignment({ ...newAssignment, dueLabel: e.target.value })} />
              <input className={`${inputCls} sm:col-span-2`} placeholder="Resource URL (https://..., optional)" value={newAssignment.resourceUrl} onChange={(e) => setNewAssignment({ ...newAssignment, resourceUrl: e.target.value })} />
              <textarea className={`${inputCls} sm:col-span-2`} rows={2} required minLength={2} placeholder="Instructions or summary" value={newAssignment.description} onChange={(e) => setNewAssignment({ ...newAssignment, description: e.target.value })} />
              <div>
                <button type="submit" disabled={busy} className={btnGold}><Plus className="h-3.5 w-3.5" /> Add Item</button>
              </div>
            </form>

            <div className="space-y-2">
              {assignments.map((a) => (
                <div key={a.id} className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-charcoal p-4 text-xs">
                  <div>
                    <p className="font-semibold text-ivory">{a.title} ({a.kind})</p>
                    <p className="text-muted">{a.courseTitle} {a.dueLabel ? `· Due ${a.dueLabel}` : ''}</p>
                  </div>
                  <button type="button" onClick={() => setConfirmDelete({ col: 'assignments', id: a.id, label: a.title })} className="text-coral"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'certificates' && (
          <div className="space-y-5">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const cid = newCert.certId.trim().toUpperCase();
                setBusy(true);
                try {
                  await saveAdminDoc(
                    'certificates',
                    cid,
                    {
                      certId: cid,
                      studentId: newCert.studentId.trim(),
                      studentName: newCert.studentName.trim(),
                      courseId: newCert.courseId,
                      courseTitle: newCert.courseTitle,
                      issueDate: newCert.issueDate,
                      status: 'verified',
                      issuedBy: adminEmail,
                      createdAt: serverTimestamp(),
                    },
                    true,
                  );
                  setNewCert({ ...newCert, certId: generateCertificateId(), studentName: '', studentId: '' });
                  notify('ok', `Issued verified certificate ${cid}.`);
                  await loadTabData('certificates');
                } catch (err) {
                  notify('err', getReadableFirebaseError(err));
                } finally {
                  setBusy(false);
                }
              }}
              className="grid grid-cols-1 gap-3 rounded-2xl border border-hairline bg-charcoal p-5 sm:grid-cols-2"
            >
              <input className={inputCls} required placeholder="Certificate ID" value={newCert.certId} onChange={(e) => setNewCert({ ...newCert, certId: e.target.value.toUpperCase() })} />
              <input className={inputCls} required type="date" value={newCert.issueDate} onChange={(e) => setNewCert({ ...newCert, issueDate: e.target.value })} />
              <input className={inputCls} required minLength={2} placeholder="Student Full Name" value={newCert.studentName} onChange={(e) => setNewCert({ ...newCert, studentName: e.target.value })} />
              <input className={inputCls} required placeholder="Student UID" value={newCert.studentId} onChange={(e) => setNewCert({ ...newCert, studentId: e.target.value })} list="student-uids" />
              <datalist id="student-uids">
                {users.map((u) => (
                  <option key={u.id} value={u.uid}>{u.displayName} ({u.email})</option>
                ))}
              </datalist>
              <select
                className={`${inputCls} sm:col-span-2`}
                value={newCert.courseId}
                onChange={(e) => {
                  const found = ACADEMY_COURSES.find((c) => c.id === e.target.value);
                  setNewCert({ ...newCert, courseId: e.target.value, courseTitle: found?.title || e.target.value });
                }}
              >
                {ACADEMY_COURSES.map((c) => (
                  <option key={c.id} value={c.id}>{c.number}. {c.title}</option>
                ))}
              </select>
              <div>
                <button type="submit" disabled={busy} className={btnGold}><BadgeCheck className="h-4 w-4" /> Issue Verified Certificate</button>
              </div>
            </form>

            <div className="space-y-2">
              {certificates.map((cert) => (
                <div key={cert.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-charcoal p-4 text-xs">
                  <div>
                    <p className="font-mono font-semibold text-cyan">{cert.certId} — {cert.studentName}</p>
                    <p className="text-muted">{cert.courseTitle} · Issued {cert.issueDate} · {cert.status}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className={btnGhost}
                      onClick={async () => {
                        setBusy(true);
                        try {
                          const nextStatus = cert.status === 'verified' ? 'revoked' : 'verified';
                          const { id: _ignoreId, ...certPayload } = cert as CertificateDoc & { id?: string; createdAt?: unknown };
                          void _ignoreId;
                          await saveAdminDoc(
                            'certificates',
                            cert.certId,
                            { ...certPayload, status: nextStatus },
                            false,
                          );
                          notify('ok', `Certificate ${cert.certId} marked ${nextStatus}.`);
                          await loadTabData('certificates');
                        } catch (err) {
                          notify('err', getReadableFirebaseError(err));
                        } finally {
                          setBusy(false);
                        }
                      }}
                    >
                      {cert.status === 'verified' ? 'Revoke' : 'Restore'}
                    </button>
                    <button type="button" onClick={() => setConfirmDelete({ col: 'certificates', id: cert.certId, label: cert.certId })} className="text-coral"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(activeTab === 'inquiries' || activeTab === 'projects') && (
          <div className="space-y-3">
            {inquiries.filter((inq) => (activeTab === 'projects' ? inq.status === 'in_progress' || inq.status === 'completed' || inq.status === 'quoted' : true)).length === 0 ? (
              <p className="rounded-xl border border-hairline bg-charcoal p-5 text-xs text-muted">
                No {activeTab} found yet.
              </p>
            ) : (
              inquiries
                .filter((inq) => (activeTab === 'projects' ? inq.status === 'in_progress' || inq.status === 'completed' || inq.status === 'quoted' : true))
                .map((inq) => (
                  <div key={inq.id} className="space-y-2 rounded-xl border border-hairline bg-charcoal p-4 text-xs">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-ivory">{inq.fullName} — {inq.service}</p>
                        <p className="text-muted">{inq.email} {inq.phone ? `· ${inq.phone}` : ''} {inq.budgetRange ? `· ${inq.budgetRange}` : ''}</p>
                        <p className="mt-1 text-ivory/80">{inq.description}</p>
                        <p className="mt-1 text-gold">Status: {inq.status} · Invoice: {inq.invoiceStatus} · Payment: {inq.paymentStatus}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setEditingInquiry(inq)} className={btnGhost}>Manage</button>
                        <button type="button" onClick={() => setConfirmDelete({ col: 'inquiries', id: inq.id, label: inq.fullName })} className="text-coral"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </div>
                  </div>
                ))
            )}
          </div>
        )}

        {activeTab === 'testimonials' && (
          <div className="space-y-5">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  await saveAdminDoc(
                    'testimonials',
                    sanitizeDocId('tst'),
                    { ...newTestimonial, createdAt: serverTimestamp() },
                    true,
                  );
                  setNewTestimonial({ author: '', role: '', organization: '', kind: 'client', quote: '', approved: false });
                  notify('ok', 'Testimonial saved.');
                  onPublicDataChanged();
                  await loadTabData('testimonials');
                } catch (err) {
                  notify('err', getReadableFirebaseError(err));
                } finally {
                  setBusy(false);
                }
              }}
              className="grid grid-cols-1 gap-3 rounded-2xl border border-hairline bg-charcoal p-5 sm:grid-cols-2"
            >
              <input className={inputCls} required minLength={2} placeholder="Author Name" value={newTestimonial.author} onChange={(e) => setNewTestimonial({ ...newTestimonial, author: e.target.value })} />
              <select className={inputCls} value={newTestimonial.kind} onChange={(e) => setNewTestimonial({ ...newTestimonial, kind: e.target.value as 'client' | 'student' })}>
                <option value="client">Client</option>
                <option value="student">Student</option>
              </select>
              <input className={inputCls} placeholder="Role (optional)" value={newTestimonial.role} onChange={(e) => setNewTestimonial({ ...newTestimonial, role: e.target.value })} />
              <input className={inputCls} placeholder="Organization (optional)" value={newTestimonial.organization} onChange={(e) => setNewTestimonial({ ...newTestimonial, organization: e.target.value })} />
              <textarea className={`${inputCls} sm:col-span-2`} rows={2} required minLength={10} placeholder="Genuine feedback quote" value={newTestimonial.quote} onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })} />
              <label className="flex items-center gap-2 text-xs text-ivory">
                <input type="checkbox" checked={newTestimonial.approved} onChange={(e) => setNewTestimonial({ ...newTestimonial, approved: e.target.checked })} />
                Approve for public display
              </label>
              <div>
                <button type="submit" disabled={busy} className={btnGold}><Plus className="h-3.5 w-3.5" /> Add Testimonial</button>
              </div>
            </form>

            <div className="space-y-2">
              {testimonials.map((t) => (
                <div key={t.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-charcoal p-4 text-xs">
                  <div>
                    <p className="font-semibold text-ivory">{t.author} ({t.kind}) — {t.approved ? 'Approved' : 'Pending'}</p>
                    <p className="mt-1 text-muted">“{t.quote}”</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className={btnGhost}
                      onClick={async () => {
                        setBusy(true);
                        try {
                          const { id: _ignoreId, ...tstPayload } = t as TestimonialDoc & { id?: string };
                          void _ignoreId;
                          await saveAdminDoc('testimonials', t.id, { ...tstPayload, approved: !t.approved }, false);
                          onPublicDataChanged();
                          await loadTabData('testimonials');
                        } catch (err) {
                          notify('err', getReadableFirebaseError(err));
                        } finally {
                          setBusy(false);
                        }
                      }}
                    >
                      {t.approved ? 'Unapprove' : 'Approve'}
                    </button>
                    <button type="button" onClick={() => setConfirmDelete({ col: 'testimonials', id: t.id, label: t.author })} className="text-coral"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="space-y-5">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  await saveAdminDoc(
                    'packages',
                    sanitizeDocId('pkg'),
                    { ...newPackage, updatedAt: serverTimestamp() },
                    true,
                  );
                  setNewPackage({ name: '', category: 'Branding', tagline: '', priceLabel: '', turnaround: '', highlightsText: '', servicePreset: '', recommended: false });
                  notify('ok', 'Package added.');
                  onPublicDataChanged();
                  await loadTabData('pricing');
                } catch (err) {
                  notify('err', getReadableFirebaseError(err));
                } finally {
                  setBusy(false);
                }
              }}
              className="grid grid-cols-1 gap-3 rounded-2xl border border-hairline bg-charcoal p-5 sm:grid-cols-2"
            >
              <input className={inputCls} required minLength={2} placeholder="Package Name" value={newPackage.name} onChange={(e) => setNewPackage({ ...newPackage, name: e.target.value })} />
              <input className={inputCls} required placeholder="Price Label (e.g. Starting at ₹4,999)" value={newPackage.priceLabel} onChange={(e) => setNewPackage({ ...newPackage, priceLabel: e.target.value })} />
              <input className={inputCls} placeholder="Turnaround" value={newPackage.turnaround} onChange={(e) => setNewPackage({ ...newPackage, turnaround: e.target.value })} />
              <input className={inputCls} placeholder="Service Preset" value={newPackage.servicePreset} onChange={(e) => setNewPackage({ ...newPackage, servicePreset: e.target.value })} />
              <textarea className={`${inputCls} sm:col-span-2`} rows={2} placeholder="Highlights (one per line)" value={newPackage.highlightsText} onChange={(e) => setNewPackage({ ...newPackage, highlightsText: e.target.value })} />
              <label className="flex items-center gap-2 text-xs text-ivory">
                <input type="checkbox" checked={newPackage.recommended} onChange={(e) => setNewPackage({ ...newPackage, recommended: e.target.checked })} />
                Highlight as Recommended
              </label>
              <div>
                <button type="submit" disabled={busy} className={btnGold}><Plus className="h-3.5 w-3.5" /> Add Package</button>
              </div>
            </form>
            <div className="space-y-2">
              {packages.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-charcoal p-4 text-xs">
                  <div>
                    <p className="font-semibold text-ivory">{p.name} — {p.priceLabel}</p>
                    <p className="text-muted">{p.turnaround}</p>
                  </div>
                  <button type="button" onClick={() => setConfirmDelete({ col: 'packages', id: p.id, label: p.name })} className="text-coral"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="space-y-5">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  await saveAdminDoc(
                    'articles',
                    sanitizeDocId('art'),
                    {
                      ...newArticle,
                      createdAt: serverTimestamp(),
                      updatedAt: serverTimestamp(),
                    },
                    true,
                  );
                  setNewArticle({ ...newArticle, title: '', summary: '', body: '', downloadLabel: '', downloadUrl: '' });
                  notify('ok', 'Article saved.');
                  onPublicDataChanged();
                  await loadTabData('resources');
                } catch (err) {
                  notify('err', getReadableFirebaseError(err));
                } finally {
                  setBusy(false);
                }
              }}
              className="grid grid-cols-1 gap-3 rounded-2xl border border-hairline bg-charcoal p-5 sm:grid-cols-2"
            >
              <input className={inputCls} required minLength={3} placeholder="Article Title" value={newArticle.title} onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })} />
              <input className={inputCls} required placeholder="Category" value={newArticle.category} onChange={(e) => setNewArticle({ ...newArticle, category: e.target.value })} />
              <input className={inputCls} placeholder="Read Time" value={newArticle.readTime} onChange={(e) => setNewArticle({ ...newArticle, readTime: e.target.value })} />
              <input className={inputCls} placeholder="Download URL (https://..., optional)" value={newArticle.downloadUrl} onChange={(e) => setNewArticle({ ...newArticle, downloadUrl: e.target.value })} />
              <input className={`${inputCls} sm:col-span-2`} required minLength={5} placeholder="Short Summary" value={newArticle.summary} onChange={(e) => setNewArticle({ ...newArticle, summary: e.target.value })} />
              <textarea className={`${inputCls} sm:col-span-2`} rows={4} required minLength={10} placeholder="Article Body" value={newArticle.body} onChange={(e) => setNewArticle({ ...newArticle, body: e.target.value })} />
              <label className="flex items-center gap-2 text-xs text-ivory">
                <input type="checkbox" checked={newArticle.published} onChange={(e) => setNewArticle({ ...newArticle, published: e.target.checked })} />
                Published publicly
              </label>
              <div>
                <button type="submit" disabled={busy} className={btnGold}><Plus className="h-3.5 w-3.5" /> Save Article</button>
              </div>
            </form>
            <div className="space-y-2">
              {articles.map((a) => (
                <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-charcoal p-4 text-xs">
                  <div>
                    <p className="font-semibold text-ivory">{a.title}</p>
                    <p className="text-muted">{a.category} · {a.published ? 'Published' : 'Draft'}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className={btnGhost}
                      onClick={async () => {
                        setBusy(true);
                        try {
                          const { id: _ignoreId, ...artPayload } = a as ArticleDoc & { id?: string };
                          void _ignoreId;
                          await saveAdminDoc('articles', a.id, { ...artPayload, published: !a.published, updatedAt: serverTimestamp() }, false);
                          onPublicDataChanged();
                          await loadTabData('resources');
                        } catch (err) {
                          notify('err', getReadableFirebaseError(err));
                        } finally {
                          setBusy(false);
                        }
                      }}
                    >
                      {a.published ? 'Unpublish' : 'Publish'}
                    </button>
                    <button type="button" onClick={() => setConfirmDelete({ col: 'articles', id: a.id, label: a.title })} className="text-coral"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'media' && (
          <div className="space-y-5">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  await saveAdminDoc(
                    'media',
                    sanitizeDocId('med'),
                    { ...newMedia, createdAt: serverTimestamp() },
                    true,
                  );
                  setNewMedia({ title: '', url: '', alt: '', mediaType: 'image', category: 'Portfolio' });
                  notify('ok', 'Media asset registered.');
                  await loadTabData('media');
                } catch (err) {
                  notify('err', getReadableFirebaseError(err));
                } finally {
                  setBusy(false);
                }
              }}
              className="grid grid-cols-1 gap-3 rounded-2xl border border-hairline bg-charcoal p-5 sm:grid-cols-2"
            >
              <input className={inputCls} required minLength={2} placeholder="Asset Title" value={newMedia.title} onChange={(e) => setNewMedia({ ...newMedia, title: e.target.value })} />
              <select className={inputCls} value={newMedia.mediaType} onChange={(e) => setNewMedia({ ...newMedia, mediaType: e.target.value as 'image' | 'video' })}>
                <option value="image">Image</option>
                <option value="video">Video</option>
              </select>
              <input className={`${inputCls} sm:col-span-2`} required minLength={8} placeholder="HTTPS or relative URL" value={newMedia.url} onChange={(e) => setNewMedia({ ...newMedia, url: e.target.value })} />
              <input className={inputCls} placeholder="Alt description" value={newMedia.alt} onChange={(e) => setNewMedia({ ...newMedia, alt: e.target.value })} />
              <input className={inputCls} placeholder="Category" value={newMedia.category} onChange={(e) => setNewMedia({ ...newMedia, category: e.target.value })} />
              <div>
                <button type="submit" disabled={busy} className={btnGold}><Plus className="h-3.5 w-3.5" /> Add Media Asset</button>
              </div>
            </form>
            <div className="space-y-2">
              {media.map((m) => (
                <div key={m.id} className="flex items-center justify-between gap-3 rounded-xl border border-hairline bg-charcoal p-4 text-xs">
                  <div className="min-w-0">
                    <p className="font-semibold text-ivory">{m.title} ({m.mediaType})</p>
                    <p className="truncate text-muted">{m.url}</p>
                  </div>
                  <button type="button" onClick={() => setConfirmDelete({ col: 'media', id: m.id, label: m.title })} className="text-coral"><Trash2 className="h-4 w-4" /></button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {editingInquiry && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-[#040406]/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-hairline bg-charcoal p-6">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-lg font-bold text-ivory">Manage Inquiry</h4>
              <button type="button" onClick={() => setEditingInquiry(null)} className="text-muted hover:text-ivory"><X className="h-5 w-5" /></button>
            </div>
            <p className="mt-1 text-xs text-muted">{editingInquiry.fullName} — {editingInquiry.service}</p>
            <div className="mt-4 space-y-3">
              <select className={inputCls} value={editingInquiry.status} onChange={(e) => setEditingInquiry({ ...editingInquiry, status: e.target.value as InquiryDoc['status'] })}>
                <option value="submitted">submitted</option>
                <option value="reviewing">reviewing</option>
                <option value="quoted">quoted</option>
                <option value="in_progress">in_progress</option>
                <option value="completed">completed</option>
                <option value="archived">archived</option>
              </select>
              <div className="grid grid-cols-2 gap-3">
                <select className={inputCls} value={editingInquiry.invoiceStatus} onChange={(e) => setEditingInquiry({ ...editingInquiry, invoiceStatus: e.target.value as InquiryDoc['invoiceStatus'] })}>
                  <option value="none">Invoice: none</option>
                  <option value="issued">Invoice: issued</option>
                  <option value="paid">Invoice: paid</option>
                </select>
                <select className={inputCls} value={editingInquiry.paymentStatus} onChange={(e) => setEditingInquiry({ ...editingInquiry, paymentStatus: e.target.value as InquiryDoc['paymentStatus'] })}>
                  <option value="unpaid">Payment: unpaid</option>
                  <option value="partial">Payment: partial</option>
                  <option value="paid">Payment: paid</option>
                </select>
              </div>
              <textarea className={inputCls} rows={2} placeholder="Quotation details (visible to client)" value={editingInquiry.quotationText ?? ''} onChange={(e) => setEditingInquiry({ ...editingInquiry, quotationText: e.target.value })} />
              <textarea className={inputCls} rows={2} placeholder="Delivery notes / link" value={editingInquiry.deliveryNote ?? ''} onChange={(e) => setEditingInquiry({ ...editingInquiry, deliveryNote: e.target.value })} />
              <button
                type="button"
                disabled={busy}
                className={btnGold}
                onClick={async () => {
                  setBusy(true);
                  try {
                    const { id: _ignoreId, ...inqPayload } = editingInquiry as InquiryDoc & { id?: string };
                    void _ignoreId;
                    await saveAdminDoc(
                      'inquiries',
                      editingInquiry.id,
                      {
                        ...inqPayload,
                        updatedAt: serverTimestamp(),
                      },
                      false,
                    );
                    setEditingInquiry(null);
                    notify('ok', 'Inquiry updated.');
                    await loadTabData(activeTab);
                  } catch (err) {
                    notify('err', getReadableFirebaseError(err));
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                Save Update
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-[#040406]/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-coral/40 bg-charcoal p-6">
            <h4 className="font-display text-lg font-bold text-ivory">Confirm deletion</h4>
            <p className="mt-2 text-sm text-muted">
              Remove <span className="font-medium text-ivory">{confirmDelete.label}</span> from {confirmDelete.col}? This cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button type="button" onClick={() => setConfirmDelete(null)} className={btnGhost}>Cancel</button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void executeDelete()}
                className="inline-flex min-h-[36px] items-center rounded-md bg-coral px-4 py-1.5 text-xs font-semibold text-[#070709]"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
