import {
  BarChart3,
  FolderPlus,
  GraduationCap,
  LogIn,
  Pencil,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useAuth } from '../context/AuthContext';
import {
  createAdminResourceCategory,
  deleteAdminPremiumMember,
  deleteAdminResource,
  deleteAdminResourceCategory,
  deleteAdminStudentAccess,
  fetchAllPremiumMembersForAdmin,
  fetchAllResourceItemsForAdmin,
  fetchAllResourceSecretsForAdmin,
  fetchAllStudentAccessForAdmin,
  fetchDownloadLogsForAdmin,
  fetchResourceCategories,
  saveAdminPremiumMember,
  saveAdminResource,
  saveAdminStudentAccess,
  uploadResourceBinary,
} from '../lib/resourcesApi';
import { ACADEMY_COURSES } from '../utils/academyData';
import {
  mergeResourceCategories,
  PremiumMemberRecord,
  RESOURCE_FILE_FORMATS,
  ResourceCategoryRecord,
  ResourceDownloadLogRecord,
  ResourceFileFormat,
  ResourceItemRecord,
  ResourceSecretRecord,
  ResourceSection,
  StudentAccessRecord,
} from '../utils/resourcesData';

type AdminTab = 'resources' | 'categories' | 'premium' | 'students' | 'stats';

interface ResourcesAdminPageProps {
  onNavigate: (href: string) => void;
}

const EMPTY_FORM = {
  id: '',
  title: '',
  description: '',
  section: 'premium' as ResourceSection,
  category: 'Premium E-Books',
  courseId: '',
  fileFormat: 'PDF' as ResourceFileFormat,
  fileSize: '',
  thumbnailUrl: '',
  previewSummary: '',
  published: true,
  featured: false,
  publishedDate: new Date().toISOString().slice(0, 10),
  downloadUrl: '',
  videoUrl: '',
  storagePath: '',
  accessInstructions: '',
};

export function ResourcesAdminPage({ onNavigate }: ResourcesAdminPageProps) {
  const { authReady, user, isAdmin, signInWithGoogle, signOutUser, authError } = useAuth();
  const [tab, setTab] = useState<AdminTab>('resources');

  const [items, setItems] = useState<ResourceItemRecord[]>([]);
  const [secrets, setSecrets] = useState<Record<string, ResourceSecretRecord>>({});
  const [categories, setCategories] = useState<ResourceCategoryRecord[]>([]);
  const [premiumMembers, setPremiumMembers] = useState<PremiumMemberRecord[]>([]);
  const [studentAccessList, setStudentAccessList] = useState<StudentAccessRecord[]>([]);
  const [downloadLogs, setDownloadLogs] = useState<ResourceDownloadLogRecord[]>([]);

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  // Resource form state
  const [form, setForm] = useState(EMPTY_FORM);
  const [savingResource, setSavingResource] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);

  // Category form state
  const [catName, setCatName] = useState('');
  const [catSection, setCatSection] = useState<ResourceSection>('premium');
  const [catDesc, setCatDesc] = useState('');

  // Premium member form state
  const [premUid, setPremUid] = useState('');
  const [premEmail, setPremEmail] = useState('');
  const [premName, setPremName] = useState('');
  const [premPlan, setPremPlan] = useState('Annual Premium');
  const [premStatus, setPremStatus] = useState<'active' | 'expired' | 'revoked'>('active');
  const [premExpires, setPremExpires] = useState('');

  // Student access form state
  const [studUid, setStudUid] = useState('');
  const [studEmail, setStudEmail] = useState('');
  const [studName, setStudName] = useState('');
  const [studStatus, setStudStatus] = useState<'active' | 'inactive'>('active');
  const [studCourses, setStudCourses] = useState<string[]>([]);

  const loadAll = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    try {
      const [resItems, resSecrets, resCats, resPrem, resStud, resLogs] = await Promise.all([
        fetchAllResourceItemsForAdmin(),
        fetchAllResourceSecretsForAdmin(),
        fetchResourceCategories(),
        fetchAllPremiumMembersForAdmin(),
        fetchAllStudentAccessForAdmin(),
        fetchDownloadLogsForAdmin(),
      ]);
      setItems(resItems);
      setSecrets(resSecrets);
      setCategories(resCats);
      setPremiumMembers(resPrem);
      setStudentAccessList(resStud);
      setDownloadLogs(resLogs);
    } catch (error) {
      setFeedback({
        kind: 'err',
        text: error instanceof Error ? error.message : 'Failed to load admin resource data.',
      });
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) {
      void loadAll();
    }
  }, [isAdmin, loadAll]);

  const availableCategories = useMemo(
    () => mergeResourceCategories(form.section, categories),
    [form.section, categories],
  );

  // Sync default category if section switched and current category isn't valid
  useEffect(() => {
    if (!availableCategories.includes(form.category)) {
      setForm((prev) => ({ ...prev, category: availableCategories[0] || '' }));
    }
  }, [availableCategories, form.category]);

  const statsSummary = useMemo(() => {
    const premiumDownloads = downloadLogs.filter((l) => l.section === 'premium').length;
    const studentDownloads = downloadLogs.filter((l) => l.section === 'student').length;
    const countsByResource = new Map<string, { title: string; section: ResourceSection; count: number }>();
    for (const log of downloadLogs) {
      const prev = countsByResource.get(log.resourceId);
      if (prev) prev.count += 1;
      else {
        countsByResource.set(log.resourceId, {
          title: log.resourceTitle,
          section: log.section,
          count: 1,
        });
      }
    }
    const topResources = [...countsByResource.values()].sort((a, b) => b.count - a.count).slice(0, 10);
    return {
      totalDownloads: downloadLogs.length,
      premiumDownloads,
      studentDownloads,
      topResources,
    };
  }, [downloadLogs]);

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingFile(true);
    setFeedback(null);
    try {
      const uploaded = await uploadResourceBinary(file, form.section);
      setForm((prev) => ({
        ...prev,
        downloadUrl: uploaded.downloadUrl,
        storagePath: uploaded.storagePath,
        fileSize: uploaded.fileSize,
        fileFormat: uploaded.inferredFormat,
      }));
      setFeedback({ kind: 'ok', text: `Uploaded ${file.name} (${uploaded.fileSize}). Remember to click Save Resource.` });
    } catch (error) {
      setFeedback({
        kind: 'err',
        text: error instanceof Error ? error.message : 'File upload failed.',
      });
    } finally {
      setUploadingFile(false);
    }
  };

  const handleSaveResource = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      setFeedback({ kind: 'err', text: 'Title and description are required.' });
      return;
    }
    setSavingResource(true);
    setFeedback(null);
    const existing = form.id ? items.find((i) => i.id === form.id) : undefined;
    const courseMatch = form.courseId
      ? ACADEMY_COURSES.find((c) => c.id === form.courseId)
      : undefined;

    try {
      await saveAdminResource({
        id: form.id || undefined,
        existingCreatedAt: existing?.createdAt,
        existingDownloadCount: existing?.downloadCount,
        title: form.title,
        description: form.description,
        section: form.section,
        category: form.category,
        courseId: form.section === 'student' ? form.courseId : '',
        courseTitle: form.section === 'student' && courseMatch ? courseMatch.title : '',
        fileFormat: form.fileFormat,
        fileSize: form.fileSize,
        thumbnailUrl: form.thumbnailUrl,
        previewSummary: form.previewSummary,
        published: form.published,
        featured: form.featured,
        publishedDate: form.publishedDate,
        downloadUrl: form.downloadUrl,
        videoUrl: form.videoUrl,
        storagePath: form.storagePath,
        accessInstructions: form.accessInstructions,
      });
      setFeedback({ kind: 'ok', text: form.id ? 'Resource updated successfully.' : 'Resource created successfully.' });
      setForm(EMPTY_FORM);
      await loadAll();
    } catch (error) {
      setFeedback({
        kind: 'err',
        text: error instanceof Error ? error.message : 'Could not save resource.',
      });
    } finally {
      setSavingResource(false);
    }
  };

  const startEditResource = (item: ResourceItemRecord) => {
    const sec = secrets[item.id];
    setForm({
      id: item.id,
      title: item.title,
      description: item.description,
      section: item.section,
      category: item.category,
      courseId: item.courseId || '',
      fileFormat: item.fileFormat,
      fileSize: item.fileSize || '',
      thumbnailUrl: item.thumbnailUrl || '',
      previewSummary: item.previewSummary || '',
      published: item.published,
      featured: item.featured,
      publishedDate: item.publishedDate,
      downloadUrl: sec?.downloadUrl || '',
      videoUrl: sec?.videoUrl || '',
      storagePath: sec?.storagePath || '',
      accessInstructions: sec?.accessInstructions || '',
    });
    setTab('resources');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteResource = async (id: string) => {
    setFeedback(null);
    try {
      await deleteAdminResource(id);
      if (form.id === id) setForm(EMPTY_FORM);
      setFeedback({ kind: 'ok', text: 'Resource deleted.' });
      await loadAll();
    } catch (error) {
      setFeedback({
        kind: 'err',
        text: error instanceof Error ? error.message : 'Failed to delete resource.',
      });
    }
  };

  const handleToggleFlag = async (item: ResourceItemRecord, field: 'published' | 'featured') => {
    const sec = secrets[item.id];
    try {
      await saveAdminResource({
        id: item.id,
        existingCreatedAt: item.createdAt,
        existingDownloadCount: item.downloadCount,
        title: item.title,
        description: item.description,
        section: item.section,
        category: item.category,
        courseId: item.courseId,
        courseTitle: item.courseTitle,
        fileFormat: item.fileFormat,
        fileSize: item.fileSize,
        thumbnailUrl: item.thumbnailUrl,
        previewSummary: item.previewSummary,
        published: field === 'published' ? !item.published : item.published,
        featured: field === 'featured' ? !item.featured : item.featured,
        publishedDate: item.publishedDate,
        downloadUrl: sec?.downloadUrl,
        videoUrl: sec?.videoUrl,
        storagePath: sec?.storagePath,
        accessInstructions: sec?.accessInstructions,
      });
      await loadAll();
    } catch (error) {
      setFeedback({
        kind: 'err',
        text: error instanceof Error ? error.message : 'Failed to update flag.',
      });
    }
  };

  const handleAddCategory = async (e: FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    setFeedback(null);
    try {
      await createAdminResourceCategory({
        name: catName,
        section: catSection,
        description: catDesc,
      });
      setCatName('');
      setCatDesc('');
      setFeedback({ kind: 'ok', text: 'Custom category created.' });
      await loadAll();
    } catch (error) {
      setFeedback({ kind: 'err', text: error instanceof Error ? error.message : 'Failed to create category.' });
    }
  };

  const handleSavePremiumMember = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const existing = premiumMembers.find((m) => m.uid === premUid.trim());
    try {
      await saveAdminPremiumMember({
        uid: premUid,
        email: premEmail,
        displayName: premName,
        plan: premPlan,
        status: premStatus,
        expiresAtLabel: premExpires,
        existingGrantedAt: existing?.grantedAt,
      });
      setPremUid('');
      setPremEmail('');
      setPremName('');
      setPremExpires('');
      setFeedback({ kind: 'ok', text: 'Premium membership saved.' });
      await loadAll();
    } catch (error) {
      setFeedback({ kind: 'err', text: error instanceof Error ? error.message : 'Failed to save premium member.' });
    }
  };

  const handleSaveStudentAccess = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    try {
      await saveAdminStudentAccess({
        uid: studUid,
        email: studEmail,
        displayName: studName,
        status: studStatus,
        courseIds: studCourses,
      });
      setStudUid('');
      setStudEmail('');
      setStudName('');
      setStudCourses([]);
      setFeedback({ kind: 'ok', text: 'Student course access saved.' });
      await loadAll();
    } catch (error) {
      setFeedback({ kind: 'err', text: error instanceof Error ? error.message : 'Failed to save student access.' });
    }
  };

  const toggleCourseSelection = (cid: string) => {
    setStudCourses((prev) =>
      prev.includes(cid) ? prev.filter((id) => id !== cid) : [...prev, cid],
    );
  };

  // Auth Gate
  if (!authReady) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#060d1f] px-5 py-20 text-center text-[#94a3b8]">
        Checking admin session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#060d1f] px-5 py-20 text-[#e2e8f0] md:px-8">
        <div className="mx-auto max-w-md rounded-3xl border border-[#38bdf8]/30 bg-[#0b1630] p-8 text-center shadow-2xl">
          <ShieldCheck className="mx-auto h-10 w-10 text-[#38bdf8]" aria-hidden="true" />
          <h1 className="font-display mt-4 text-2xl font-bold text-white">
            Resources Admin Manager
          </h1>
          <p className="mt-2 text-sm text-[#94a3b8]">
            Sign in with your authorized AS Creative Hub administrator Google account to upload
            resources, manage categories, and grant Premium or Student access.
          </p>
          {authError && <p className="mt-3 text-xs text-rose-300">{authError}</p>}
          <button
            type="button"
            onClick={() => void signInWithGoogle('client')}
            className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-5 text-sm font-semibold text-white hover:bg-[#3b82f6]"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-[#060d1f] px-5 py-20 text-[#e2e8f0] md:px-8">
        <div className="mx-auto max-w-md rounded-3xl border border-rose-500/35 bg-[#0b1630] p-8 text-center shadow-2xl">
          <ShieldAlert className="mx-auto h-10 w-10 text-rose-400" aria-hidden="true" />
          <h1 className="font-display mt-4 text-2xl font-bold text-white">Admin Access Required</h1>
          <p className="mt-2 text-sm text-[#94a3b8]">
            Signed in as <strong className="text-white">{user.email}</strong>. This account does not
            have administrator privileges for managing resources.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex min-h-[40px] items-center rounded-xl border border-white/20 px-4 text-xs font-semibold text-[#e2e8f0] hover:border-[#38bdf8]"
            >
              Sign Out
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/resources')}
              className="inline-flex min-h-[40px] items-center rounded-xl bg-[#2563eb] px-4 text-xs font-semibold text-white hover:bg-[#3b82f6]"
            >
              Back to Resources
            </button>
          </div>
        </div>
      </div>
    );
  }

  const tabs: { id: AdminTab; label: string; Icon: typeof Plus }[] = [
    { id: 'resources', label: `Resources (${items.length})`, Icon: Sparkles },
    { id: 'categories', label: `Categories (${categories.length})`, Icon: FolderPlus },
    { id: 'premium', label: `Premium (${premiumMembers.length})`, Icon: Users },
    { id: 'students', label: `Students (${studentAccessList.length})`, Icon: GraduationCap },
    { id: 'stats', label: `Downloads (${downloadLogs.length})`, Icon: BarChart3 },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#060d1f] via-[#071128] to-[#050b18] text-[#e2e8f0]">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Resources', href: '/resources' },
            { label: 'Admin Manager' },
          ]}
          onNavigate={onNavigate}
        />

        <header className="flex flex-col gap-4 rounded-3xl border border-[#38bdf8]/25 bg-[#0b1630] p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-[#38bdf8] uppercase">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              AS Creative Hub Admin Console
            </p>
            <h1 className="font-display mt-2 text-2xl font-bold text-white md:text-3xl">
              Resources Management
            </h1>
            <p className="mt-1 text-xs text-[#94a3b8]">
              Protected download/video URLs are saved separately in Firestore (`resourceSecrets`) and
              never returned in public catalog queries.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('/resources/premium')}
              className="min-h-[38px] rounded-xl border border-white/15 px-3.5 text-xs font-medium text-[#cbd5e1] hover:border-[#38bdf8]/50 hover:text-white"
            >
              View Premium
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/resources/student')}
              className="min-h-[38px] rounded-xl border border-white/15 px-3.5 text-xs font-medium text-[#cbd5e1] hover:border-[#38bdf8]/50 hover:text-white"
            >
              View Student
            </button>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="min-h-[38px] rounded-xl border border-white/15 px-3.5 text-xs font-medium text-[#cbd5e1] hover:border-rose-400/50 hover:text-rose-200"
            >
              Sign Out
            </button>
          </div>
        </header>

        {/* Feedback */}
        {feedback && (
          <div
            role="status"
            className={`mt-5 rounded-xl border px-4 py-3 text-sm ${
              feedback.kind === 'ok'
                ? 'border-emerald-400/40 bg-emerald-950/40 text-emerald-200'
                : 'border-rose-400/40 bg-rose-950/40 text-rose-200'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-4 text-xs font-semibold transition-colors ${
                tab === id
                  ? 'border-[#38bdf8] bg-[#2563eb] text-white'
                  : 'border-white/10 bg-[#0b1630] text-[#cbd5e1] hover:border-[#38bdf8]/45 hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        {loading && (
          <p className="mt-6 text-xs text-[#94a3b8]">Refreshing Firestore records...</p>
        )}

        {/* TAB 1: RESOURCES CRUD */}
        {tab === 'resources' && (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={(e) => void handleSaveResource(e)}
              className="space-y-4 rounded-3xl border border-[#3b82f6]/25 bg-[#0b1630] p-6 lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-white">
                  {form.id ? 'Edit Resource' : 'Add New Resource'}
                </h2>
                {form.id && (
                  <button
                    type="button"
                    onClick={() => setForm(EMPTY_FORM)}
                    className="text-xs font-medium text-[#38bdf8] hover:underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#cbd5e1]">Title *</label>
                <input
                  required
                  type="text"
                  maxLength={160}
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white focus:border-[#38bdf8] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#cbd5e1]">Description *</label>
                <textarea
                  required
                  rows={3}
                  maxLength={1000}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-[#060d1f] p-3 text-sm text-white focus:border-[#38bdf8] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#cbd5e1]">Section</label>
                  <select
                    value={form.section}
                    onChange={(e) =>
                      setForm({ ...form, section: e.target.value as ResourceSection })
                    }
                    className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
                  >
                    <option value="premium">Premium Resources</option>
                    <option value="student">Student Resources</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#cbd5e1]">Format</label>
                  <select
                    value={form.fileFormat}
                    onChange={(e) =>
                      setForm({ ...form, fileFormat: e.target.value as ResourceFileFormat })
                    }
                    className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
                  >
                    {RESOURCE_FILE_FORMATS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#cbd5e1]">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
                >
                  {availableCategories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {form.section === 'student' && (
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#cbd5e1]">
                    Linked Academy Course (restricts access)
                  </label>
                  <select
                    value={form.courseId}
                    onChange={(e) => setForm({ ...form, courseId: e.target.value })}
                    className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
                  >
                    <option value="">General (All verified students)</option>
                    {ACADEMY_COURSES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.number}. {c.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#cbd5e1]">File Size</label>
                  <input
                    type="text"
                    placeholder="e.g. 12.4 MB"
                    value={form.fileSize}
                    onChange={(e) => setForm({ ...form, fileSize: e.target.value })}
                    className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#cbd5e1]">Published Date</label>
                  <input
                    type="date"
                    value={form.publishedDate}
                    onChange={(e) => setForm({ ...form, publishedDate: e.target.value })}
                    className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#cbd5e1]">
                  Thumbnail Image URL (https:// or /assets/...)
                </label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={form.thumbnailUrl}
                  onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })}
                  className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#cbd5e1]">Preview Summary</label>
                <textarea
                  rows={2}
                  maxLength={1200}
                  value={form.previewSummary}
                  onChange={(e) => setForm({ ...form, previewSummary: e.target.value })}
                  placeholder="Short public overview of what's inside..."
                  className="w-full rounded-xl border border-white/15 bg-[#060d1f] p-3 text-sm text-white"
                />
              </div>

              {/* Protected Upload / URLs */}
              <div className="space-y-3 rounded-2xl border border-[#38bdf8]/25 bg-[#060d1f] p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#38bdf8]">Protected File / Video Delivery</p>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#38bdf8]/40 bg-[#0d1f42] px-2.5 py-1 text-[11px] font-semibold text-[#bae6fd] hover:bg-[#1a3a70]">
                    <Upload className="h-3 w-3" aria-hidden="true" />
                    {uploadingFile ? 'Uploading...' : 'Upload PDF/ZIP/Img'}
                    <input
                      type="file"
                      accept=".pdf,.zip,.png,.jpg,.jpeg,.webp,.svg"
                      disabled={uploadingFile}
                      onChange={(e) => void handleFileUpload(e)}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] text-[#94a3b8]">Protected Download URL (HTTPS)</label>
                  <input
                    type="text"
                    placeholder="https://..."
                    value={form.downloadUrl}
                    onChange={(e) => setForm({ ...form, downloadUrl: e.target.value })}
                    className="min-h-[38px] w-full rounded-lg border border-white/15 bg-[#0b1630] px-3 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#94a3b8]">Protected Video URL (YouTube / Vimeo HTTPS)</label>
                  <input
                    type="text"
                    placeholder="https://youtu.be/..."
                    value={form.videoUrl}
                    onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                    className="min-h-[38px] w-full rounded-lg border border-white/15 bg-[#0b1630] px-3 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#94a3b8]">Access Instructions (optional)</label>
                  <input
                    type="text"
                    placeholder="Shown only to authorized users"
                    value={form.accessInstructions}
                    onChange={(e) => setForm({ ...form, accessInstructions: e.target.value })}
                    className="min-h-[38px] w-full rounded-lg border border-white/15 bg-[#0b1630] px-3 text-xs text-white"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-5 pt-1 text-xs">
                <label className="inline-flex cursor-pointer items-center gap-2 text-[#e2e8f0]">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) => setForm({ ...form, published: e.target.checked })}
                    className="h-4 w-4 accent-[#2563eb]"
                  />
                  Published (visible in catalog)
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 text-[#e2e8f0]">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="h-4 w-4 accent-[#2563eb]"
                  />
                  Featured
                </label>
              </div>

              <button
                type="submit"
                disabled={savingResource}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-5 text-sm font-semibold text-white hover:bg-[#3b82f6] disabled:opacity-60"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                {savingResource ? 'Saving...' : form.id ? 'Save Changes' : 'Create Resource'}
              </button>
            </form>

            {/* Existing resources table */}
            <div className="space-y-3 lg:col-span-7">
              <h2 className="font-display text-lg font-bold text-white">
                All Resources ({items.length})
              </h2>
              {items.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-[#0b1630] p-10 text-center text-sm text-[#94a3b8]">
                  No resources created yet. Use the form on the left to add your first Premium or
                  Student resource.
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => {
                    const sec = secrets[item.id];
                    return (
                      <article
                        key={item.id}
                        className="rounded-2xl border border-white/10 bg-[#0b1630] p-4"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-[11px]">
                              <span
                                className={`rounded-full px-2.5 py-0.5 font-semibold ${
                                  item.section === 'premium'
                                    ? 'bg-[#2563eb]/25 text-[#93c5fd]'
                                    : 'bg-slate-700/70 text-[#e2e8f0]'
                                }`}
                              >
                                {item.section}
                              </span>
                              <span className="text-[#94a3b8]">{item.category}</span>
                              <span className="font-mono text-[#cbd5e1]">{item.fileFormat}</span>
                              {!item.published && (
                                <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-amber-200">
                                  Draft
                                </span>
                              )}
                              {item.featured && (
                                <span className="inline-flex items-center gap-0.5 text-[#38bdf8]">
                                  <Star className="h-3 w-3 fill-current" /> Featured
                                </span>
                              )}
                            </div>
                            <h3 className="mt-1.5 font-display text-base font-bold text-white">
                              {item.title}
                            </h3>
                            <p className="mt-0.5 text-xs text-[#94a3b8]">
                              {item.courseTitle ? `${item.courseTitle} · ` : ''}
                              {sec?.downloadUrl || sec?.videoUrl
                                ? 'Protected link attached'
                                : 'No protected link yet'}
                            </p>
                          </div>

                          <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => void handleToggleFlag(item, 'published')}
                              className="rounded-lg border border-white/15 px-2.5 py-1.5 text-[11px] font-medium text-[#cbd5e1] hover:border-[#38bdf8]"
                            >
                              {item.published ? 'Unpublish' : 'Publish'}
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleToggleFlag(item, 'featured')}
                              className="rounded-lg border border-white/15 px-2.5 py-1.5 text-[11px] font-medium text-[#cbd5e1] hover:border-[#38bdf8]"
                            >
                              {item.featured ? 'Unfeature' : 'Feature'}
                            </button>
                            <button
                              type="button"
                              aria-label={`Edit ${item.title}`}
                              onClick={() => startEditResource(item)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-[#cbd5e1] hover:border-[#38bdf8] hover:text-white"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete ${item.title}`}
                              onClick={() => void handleDeleteResource(item.id)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-500/30 text-rose-300 hover:bg-rose-500/20"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: CUSTOM CATEGORIES */}
        {tab === 'categories' && (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={(e) => void handleAddCategory(e)}
              className="space-y-4 rounded-3xl border border-[#3b82f6]/25 bg-[#0b1630] p-6 lg:col-span-5"
            >
              <h2 className="font-display text-lg font-bold text-white">Create Custom Category</h2>
              <p className="text-xs text-[#94a3b8]">
                The 12 official Premium and 12 official Student categories are built in automatically.
                Add extra categories here if needed.
              </p>
              <input
                required
                type="text"
                maxLength={80}
                placeholder="Category name"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
              />
              <select
                value={catSection}
                onChange={(e) => setCatSection(e.target.value as ResourceSection)}
                className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
              >
                <option value="premium">Premium Resources</option>
                <option value="student">Student Resources</option>
              </select>
              <input
                type="text"
                maxLength={300}
                placeholder="Optional description"
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
              />
              <button
                type="submit"
                className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl bg-[#2563eb] text-sm font-semibold text-white hover:bg-[#3b82f6]"
              >
                Add Category
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              <h2 className="font-display text-lg font-bold text-white">
                Custom Categories ({categories.length})
              </h2>
              {categories.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-[#0b1630] p-8 text-center text-sm text-[#94a3b8]">
                  No custom categories added yet.
                </div>
              ) : (
                categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0b1630] p-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{cat.name}</p>
                      <p className="text-xs text-[#94a3b8]">
                        Section: {cat.section} {cat.description ? `· ${cat.description}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Delete category ${cat.name}`}
                      onClick={() => void deleteAdminResourceCategory(cat.id).then(loadAll)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-500/30 text-rose-300 hover:bg-rose-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PREMIUM MEMBERS */}
        {tab === 'premium' && (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={(e) => void handleSavePremiumMember(e)}
              className="space-y-4 rounded-3xl border border-[#3b82f6]/25 bg-[#0b1630] p-6 lg:col-span-5"
            >
              <h2 className="font-display text-lg font-bold text-white">Grant / Update Premium Member</h2>
              <input
                required
                type="text"
                placeholder="Firebase User UID *"
                value={premUid}
                onChange={(e) => setPremUid(e.target.value)}
                className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
              />
              <input
                required
                type="email"
                placeholder="Member Email *"
                value={premEmail}
                onChange={(e) => setPremEmail(e.target.value)}
                className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
              />
              <input
                required
                type="text"
                placeholder="Display Name *"
                value={premName}
                onChange={(e) => setPremName(e.target.value)}
                className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Plan label"
                  value={premPlan}
                  onChange={(e) => setPremPlan(e.target.value)}
                  className="min-h-[40px] rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
                />
                <select
                  value={premStatus}
                  onChange={(e) =>
                    setPremStatus(e.target.value as 'active' | 'expired' | 'revoked')
                  }
                  className="min-h-[40px] rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
                >
                  <option value="active">Active</option>
                  <option value="expired">Expired</option>
                  <option value="revoked">Revoked</option>
                </select>
              </div>
              <input
                type="text"
                placeholder="Renewal / Expiry label (e.g. 2027-12-31)"
                value={premExpires}
                onChange={(e) => setPremExpires(e.target.value)}
                className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
              />
              <button
                type="submit"
                className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl bg-[#2563eb] text-sm font-semibold text-white hover:bg-[#3b82f6]"
              >
                Save Premium Membership
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              <h2 className="font-display text-lg font-bold text-white">
                Premium Members ({premiumMembers.length})
              </h2>
              {premiumMembers.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-[#0b1630] p-8 text-center text-sm text-[#94a3b8]">
                  No Premium members registered yet.
                </div>
              ) : (
                premiumMembers.map((m) => (
                  <div
                    key={m.uid}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0b1630] p-4"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {m.displayName} <span className="text-xs text-[#94a3b8]">({m.email})</span>
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[11px] text-[#94a3b8]">
                        UID: {m.uid} · {m.plan} · Status: {m.status}
                        {m.expiresAtLabel ? ` · Exp: ${m.expiresAtLabel}` : ''}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setPremUid(m.uid);
                          setPremEmail(m.email);
                          setPremName(m.displayName);
                          setPremPlan(m.plan);
                          setPremStatus(m.status);
                          setPremExpires(m.expiresAtLabel || '');
                        }}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-[#cbd5e1] hover:border-[#38bdf8]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteAdminPremiumMember(m.uid).then(loadAll)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-500/30 text-rose-300 hover:bg-rose-500/20"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 4: STUDENT COURSE ACCESS */}
        {tab === 'students' && (
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={(e) => void handleSaveStudentAccess(e)}
              className="space-y-4 rounded-3xl border border-[#3b82f6]/25 bg-[#0b1630] p-6 lg:col-span-5"
            >
              <h2 className="font-display text-lg font-bold text-white">Assign Student Course Access</h2>
              <input
                required
                type="text"
                placeholder="Firebase User UID *"
                value={studUid}
                onChange={(e) => setStudUid(e.target.value)}
                className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
              />
              <input
                required
                type="email"
                placeholder="Student Email *"
                value={studEmail}
                onChange={(e) => setStudEmail(e.target.value)}
                className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
              />
              <input
                required
                type="text"
                placeholder="Student Name *"
                value={studName}
                onChange={(e) => setStudName(e.target.value)}
                className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
              />
              <select
                value={studStatus}
                onChange={(e) => setStudStatus(e.target.value as 'active' | 'inactive')}
                className="min-h-[40px] w-full rounded-xl border border-white/15 bg-[#060d1f] px-3 text-sm text-white"
              >
                <option value="active">Active Student</option>
                <option value="inactive">Inactive</option>
              </select>

              <div>
                <p className="mb-2 text-xs font-semibold text-[#cbd5e1]">
                  Enrolled Courses ({studCourses.length} selected)
                </p>
                <div className="max-h-56 space-y-1.5 overflow-y-auto rounded-xl border border-white/10 bg-[#060d1f] p-3">
                  {ACADEMY_COURSES.map((c) => (
                    <label
                      key={c.id}
                      className="flex cursor-pointer items-center gap-2 text-xs text-[#e2e8f0]"
                    >
                      <input
                        type="checkbox"
                        checked={studCourses.includes(c.id)}
                        onChange={() => toggleCourseSelection(c.id)}
                        className="h-3.5 w-3.5 accent-[#2563eb]"
                      />
                      <span>
                        {c.number}. {c.title}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl bg-[#2563eb] text-sm font-semibold text-white hover:bg-[#3b82f6]"
              >
                Save Student Access
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              <h2 className="font-display text-lg font-bold text-white">
                Verified Students ({studentAccessList.length})
              </h2>
              {studentAccessList.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-[#0b1630] p-8 text-center text-sm text-[#94a3b8]">
                  No student access grants added yet.
                </div>
              ) : (
                studentAccessList.map((s) => (
                  <div
                    key={s.uid}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#0b1630] p-4"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {s.displayName} <span className="text-xs text-[#94a3b8]">({s.email})</span>
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#94a3b8]">
                        UID: {s.uid} · Status: {s.status} · Courses: {s.courseIds.length}
                      </p>
                      {s.courseIds.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {s.courseIds.map((cid) => (
                            <span
                              key={cid}
                              className="rounded-md bg-[#0f2447] px-2 py-0.5 text-[10px] text-[#bae6fd]"
                            >
                              {ACADEMY_COURSES.find((c) => c.id === cid)?.title ?? cid}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setStudUid(s.uid);
                          setStudEmail(s.email);
                          setStudName(s.displayName);
                          setStudStatus(s.status);
                          setStudCourses(s.courseIds);
                        }}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-[#cbd5e1] hover:border-[#38bdf8]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteAdminStudentAccess(s.uid).then(loadAll)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-500/30 text-rose-300 hover:bg-rose-500/20"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 5: DOWNLOAD STATS */}
        {tab === 'stats' && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#38bdf8]/25 bg-[#0b1630] p-5">
                <p className="text-xs text-[#94a3b8]">Recorded Downloads</p>
                <p className="font-display mt-1 text-3xl font-bold tabular-nums text-white">
                  {statsSummary.totalDownloads}
                </p>
              </div>
              <div className="rounded-2xl border border-[#3b82f6]/25 bg-[#0b1630] p-5">
                <p className="text-xs text-[#94a3b8]">Premium Section</p>
                <p className="font-display mt-1 text-3xl font-bold tabular-nums text-[#38bdf8]">
                  {statsSummary.premiumDownloads}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0b1630] p-5">
                <p className="text-xs text-[#94a3b8]">Student Section</p>
                <p className="font-display mt-1 text-3xl font-bold tabular-nums text-[#93c5fd]">
                  {statsSummary.studentDownloads}
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#0b1630] p-6">
              <h2 className="font-display text-lg font-bold text-white">Top Resources by Downloads</h2>
              {statsSummary.topResources.length === 0 ? (
                <p className="mt-3 text-sm text-[#94a3b8]">No download activity logged yet.</p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-white/10 text-xs text-[#94a3b8]">
                      <tr>
                        <th className="py-2 pr-4 font-medium">Resource</th>
                        <th className="py-2 pr-4 font-medium">Section</th>
                        <th className="py-2 font-medium text-right">Downloads</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {statsSummary.topResources.map((r) => (
                        <tr key={`${r.section}-${r.title}`}>
                          <td className="py-2.5 pr-4 font-medium text-white">{r.title}</td>
                          <td className="py-2.5 pr-4 capitalize text-[#94a3b8]">{r.section}</td>
                          <td className="py-2.5 text-right font-mono text-[#38bdf8]">{r.count}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
