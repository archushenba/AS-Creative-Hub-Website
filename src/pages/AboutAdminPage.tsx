import { Award, CheckCircle2, FileText, LogIn, Plus, Save, Share2, ShieldAlert, Trash2, Users } from 'lucide-react';
import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useAuth } from '../context/AuthContext';
import {
  deleteMilestoneAdmin,
  deleteTeamMemberAdmin,
  fetchAllAboutSectionsAdmin,
  fetchAllMilestonesAdmin,
  fetchAllTeamMembersAdmin,
  saveAboutSectionAdmin,
  saveMilestoneAdmin,
  saveSiteSettingsAdmin,
  saveTeamMemberAdmin,
} from '../lib/aboutCmsApi';
import { fetchSiteSettings, SiteSettingsDoc } from '../lib/firestoreApi';
import {
  AboutSectionDoc,
  DEFAULT_ABOUT_SECTIONS,
  DEFAULT_MILESTONES,
  DEFAULT_TEAM_MEMBERS,
  getInitials,
  mergeAboutSections,
  MilestoneDoc,
  MilestoneGroup,
  MilestoneStatus,
  TeamMemberDoc,
} from '../utils/aboutData';
import { isValidOptionalHttpsUrl } from '../utils/socialLinks';
import { STUDIO_INFO } from '../utils/studioData';

type Tab = 'sections' | 'team' | 'milestones' | 'social';

interface AboutAdminPageProps {
  onNavigate: (href: string) => void;
  onSettingsUpdated?: (settings: SiteSettingsDoc) => void;
}

export function AboutAdminPage({ onNavigate, onSettingsUpdated }: AboutAdminPageProps) {
  const { authReady, user, isAdmin, signInWithGoogle, signOutUser, authError } = useAuth();
  const [tab, setTab] = useState<Tab>('sections');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const [sections, setSections] = useState<AboutSectionDoc[]>(() => [...DEFAULT_ABOUT_SECTIONS]);
  const [selectedSectionId, setSelectedSectionId] = useState<string>(DEFAULT_ABOUT_SECTIONS[0].id);

  const [team, setTeam] = useState<TeamMemberDoc[]>(() => [...DEFAULT_TEAM_MEMBERS]);
  const [memberForm, setMemberForm] = useState<TeamMemberDoc>({
    id: '',
    name: '',
    role: '',
    bio: '',
    initials: '',
    isFounder: false,
    displayOrder: 2,
    published: true,
  });

  const [milestones, setMilestones] = useState<MilestoneDoc[]>(() => [...DEFAULT_MILESTONES]);
  const [milestoneForm, setMilestoneForm] = useState<MilestoneDoc>({
    id: '',
    title: '',
    period: '2026',
    group: 'current',
    status: 'in progress',
    description: '',
    displayOrder: 4,
    published: true,
  });

  const [socialForm, setSocialForm] = useState({
    brandName: STUDIO_INFO.name as string,
    tagline: STUDIO_INFO.tagline as string,
    slogan: STUDIO_INFO.slogan as string,
    email: STUDIO_INFO.email as string,
    instagramHandle: STUDIO_INFO.instagramHandle as string,
    instagramUrl: STUDIO_INFO.instagramUrl as string,
    youtubeLabel: STUDIO_INFO.youtubeLabel as string,
    youtubeUrl: STUDIO_INFO.youtubeUrl as string,
    facebookLabel: STUDIO_INFO.facebookLabel as string,
    facebookUrl: STUDIO_INFO.facebookUrl as string,
    linkedinLabel: STUDIO_INFO.linkedinLabel as string,
    linkedinUrl: STUDIO_INFO.linkedinUrl as string,
    whatsappNumber: '',
    mission: '',
    vision: '',
    announcement: '',
  });

  const loadAll = useCallback(async () => {
    if (!isAdmin) return;
    setBusy(true);
    try {
      const [liveSec, liveTeam, liveMs, liveSettings] = await Promise.all([
        fetchAllAboutSectionsAdmin(),
        fetchAllTeamMembersAdmin(),
        fetchAllMilestonesAdmin(),
        fetchSiteSettings(),
      ]);
      setSections(mergeAboutSections(DEFAULT_ABOUT_SECTIONS, liveSec));
      if (liveTeam.length > 0) setTeam(liveTeam);
      if (liveMs.length > 0) setMilestones(liveMs);
      if (liveSettings) {
        setSocialForm({
          brandName: liveSettings.brandName || STUDIO_INFO.name,
          tagline: liveSettings.tagline || STUDIO_INFO.tagline,
          slogan: liveSettings.slogan || STUDIO_INFO.slogan,
          email: liveSettings.email || STUDIO_INFO.email,
          instagramHandle: liveSettings.instagramHandle ?? STUDIO_INFO.instagramHandle,
          instagramUrl: liveSettings.instagramUrl ?? STUDIO_INFO.instagramUrl,
          youtubeLabel: liveSettings.youtubeLabel ?? STUDIO_INFO.youtubeLabel,
          youtubeUrl: liveSettings.youtubeUrl ?? STUDIO_INFO.youtubeUrl,
          facebookLabel: liveSettings.facebookLabel ?? STUDIO_INFO.facebookLabel,
          facebookUrl: liveSettings.facebookUrl ?? STUDIO_INFO.facebookUrl,
          linkedinLabel: liveSettings.linkedinLabel ?? STUDIO_INFO.linkedinLabel,
          linkedinUrl: liveSettings.linkedinUrl ?? STUDIO_INFO.linkedinUrl,
          whatsappNumber: liveSettings.whatsappNumber ?? '',
          mission: liveSettings.mission ?? '',
          vision: liveSettings.vision ?? '',
          announcement: liveSettings.announcement ?? '',
        });
      }
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Could not load About CMS data.',
      });
    } finally {
      setBusy(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const activeSection =
    sections.find((s) => s.id === selectedSectionId) ?? sections[0];

  const handleSaveSection = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeSection) return;
    setBusy(true);
    setFeedback(null);
    try {
      await saveAboutSectionAdmin(activeSection);
      setFeedback({ kind: 'ok', text: `Saved "${activeSection.title}".` });
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Failed to save section.',
      });
    } finally {
      setBusy(false);
    }
  };

  const updateActiveSection = (patch: Partial<AboutSectionDoc>) => {
    setSections((prev) =>
      prev.map((s) => (s.id === selectedSectionId ? { ...s, ...patch } : s)),
    );
  };

  const handleSaveMember = async (e: FormEvent) => {
    e.preventDefault();
    if (!memberForm.name.trim() || !memberForm.role.trim()) {
      setFeedback({ kind: 'err', text: 'Name and role are required.' });
      return;
    }
    setBusy(true);
    setFeedback(null);
    try {
      const record: TeamMemberDoc = {
        ...memberForm,
        id: memberForm.id.trim() || memberForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        initials: memberForm.initials.trim() || getInitials(memberForm.name),
      };
      await saveTeamMemberAdmin(record);
      await loadAll();
      setMemberForm({
        id: '',
        name: '',
        role: '',
        bio: '',
        initials: '',
        isFounder: false,
        displayOrder: team.length + 1,
        published: true,
      });
      setFeedback({ kind: 'ok', text: `Saved team member "${record.name}".` });
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Failed to save team member.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteMember = async (id: string) => {
    setBusy(true);
    setFeedback(null);
    try {
      await deleteTeamMemberAdmin(id);
      setTeam((prev) => prev.filter((m) => m.id !== id));
      setFeedback({ kind: 'ok', text: 'Removed team member.' });
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Failed to remove team member.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleSaveMilestone = async (e: FormEvent) => {
    e.preventDefault();
    if (!milestoneForm.title.trim()) {
      setFeedback({ kind: 'err', text: 'Milestone title is required.' });
      return;
    }
    setBusy(true);
    setFeedback(null);
    try {
      const record: MilestoneDoc = {
        ...milestoneForm,
        id: milestoneForm.id.trim() || milestoneForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      };
      await saveMilestoneAdmin(record);
      await loadAll();
      setMilestoneForm({
        id: '',
        title: '',
        period: '2026',
        group: 'current',
        status: 'in progress',
        description: '',
        displayOrder: milestones.length + 1,
        published: true,
      });
      setFeedback({ kind: 'ok', text: `Saved milestone "${record.title}".` });
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Failed to save milestone.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteMilestone = async (id: string) => {
    setBusy(true);
    setFeedback(null);
    try {
      await deleteMilestoneAdmin(id);
      setMilestones((prev) => prev.filter((m) => m.id !== id));
      setFeedback({ kind: 'ok', text: 'Removed milestone.' });
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Failed to remove milestone.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSocialLinks = async (e: FormEvent) => {
    e.preventDefault();
    const urlChecks = [
      { label: 'Instagram URL', value: socialForm.instagramUrl },
      { label: 'YouTube URL', value: socialForm.youtubeUrl },
      { label: 'Facebook URL', value: socialForm.facebookUrl },
      { label: 'LinkedIn URL', value: socialForm.linkedinUrl },
    ];
    for (const check of urlChecks) {
      if (!isValidOptionalHttpsUrl(check.value)) {
        setFeedback({
          kind: 'err',
          text: `${check.label} must be empty or start with https:// (valid domain).`,
        });
        return;
      }
    }
    setBusy(true);
    setFeedback(null);
    try {
      const updated = await saveSiteSettingsAdmin(socialForm);
      onSettingsUpdated?.(updated);
      setFeedback({ kind: 'ok', text: 'Social media links saved and live.' });
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Failed to save social media links.',
      });
    } finally {
      setBusy(false);
    }
  };

  if (!authReady) {
    return (
      <section className="mx-auto max-w-4xl px-5 py-20 text-center text-sm text-[#94a3b8]">
        Checking admin session...
      </section>
    );
  }

  if (!user) {
    return (
      <section className="mx-auto max-w-xl px-5 py-20">
        <div className="rounded-3xl border border-[#38bdf8]/25 bg-[#071122]/90 p-8 text-center shadow-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#38bdf8] uppercase">
            Admin Only
          </p>
          <h1 className="font-display mt-2 text-2xl font-bold text-white">About Content Manager</h1>
          <p className="mt-3 text-sm text-[#94a3b8]">
            Sign in with your authorized AS Creative Hub administrator account to edit About
            sections, Leadership &amp; Team members, and Milestones. Our Inspiration remains
            protected and untouched.
          </p>
          {authError && <p className="mt-3 text-xs text-rose-400">{authError}</p>}
          <button
            type="button"
            onClick={() => signInWithGoogle()}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2563eb] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#38bdf8] hover:text-[#03050a]"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            Sign in with Google
          </button>
        </div>
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="mx-auto max-w-xl px-5 py-20">
        <div className="rounded-3xl border border-rose-500/30 bg-[#071122]/90 p-8 text-center shadow-2xl">
          <ShieldAlert className="mx-auto h-10 w-10 text-rose-400" aria-hidden="true" />
          <h1 className="font-display mt-3 text-2xl font-bold text-white">Access Restricted</h1>
          <p className="mt-2 text-sm text-[#94a3b8]">
            Your account ({user.email}) does not have administrator privileges to manage About
            content.
          </p>
          <button
            type="button"
            onClick={() => signOutUser()}
            className="mt-6 rounded-xl border border-[#94a3b8]/35 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/5"
          >
            Sign Out
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
          { label: 'Manage About Content' },
        ]}
        onNavigate={onNavigate}
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#38bdf8] uppercase">
            CMS Editor · Admin
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold text-white">
            Manage About, Team &amp; Milestones
          </h1>
          <p className="mt-1 text-xs text-[#94a3b8]">
            Signed in as {user.email}. Our Inspiration is intentionally excluded from editing here.
          </p>
        </div>
        <button
          type="button"
          onClick={() => signOutUser()}
          className="rounded-xl border border-[#94a3b8]/30 px-4 py-2 text-xs font-semibold text-[#e2e8f0] hover:border-[#38bdf8]/50 hover:text-white"
        >
          Sign Out
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className={`mt-5 flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
            feedback.kind === 'ok'
              ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
              : 'border-rose-400/35 bg-rose-500/10 text-rose-200'
          }`}
        >
          {feedback.kind === 'ok' && <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-[#94a3b8]/20 pb-3">
        {[
          { id: 'sections' as Tab, label: 'About Sections (17)', Icon: FileText },
          { id: 'team' as Tab, label: 'Leadership & Team', Icon: Users },
          { id: 'milestones' as Tab, label: 'Milestones', Icon: Award },
          { id: 'social' as Tab, label: 'Social Media', Icon: Share2 },
        ].map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors ${
              tab === id
                ? 'bg-[#2563eb] text-white'
                : 'border border-[#94a3b8]/25 bg-white/5 text-[#cbd5e1] hover:text-white'
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {tab === 'sections' && activeSection && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-1.5 lg:col-span-4">
            {sections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedSectionId(s.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                  s.id === selectedSectionId
                    ? 'border border-[#38bdf8]/50 bg-[#38bdf8]/15 text-white'
                    : 'border border-transparent bg-[#071122]/80 text-[#cbd5e1] hover:border-[#94a3b8]/25'
                }`}
              >
                <span>
                  {String(s.order).padStart(2, '0')}. {s.title}
                </span>
                <span className={s.published ? 'text-emerald-300' : 'text-[#94a3b8]'}>
                  {s.published ? 'Live' : 'Draft'}
                </span>
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSaveSection}
            className="rounded-2xl border border-[#94a3b8]/20 bg-[#071122]/85 p-6 lg:col-span-8"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-[#cbd5e1]">Section Title</span>
                <input
                  type="text"
                  value={activeSection.title}
                  onChange={(e) => updateActiveSection({ title: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#94a3b8]/25 bg-[#040914] px-3.5 py-2.5 text-sm text-white focus:border-[#38bdf8] focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-[#cbd5e1]">Badge (optional)</span>
                <input
                  type="text"
                  value={activeSection.badge ?? ''}
                  onChange={(e) => updateActiveSection({ badge: e.target.value })}
                  placeholder="e.g., Aspirations"
                  className="mt-1.5 w-full rounded-xl border border-[#94a3b8]/25 bg-[#040914] px-3.5 py-2.5 text-sm text-white focus:border-[#38bdf8] focus:outline-none"
                />
              </label>
            </div>

            <label className="mt-4 block">
              <span className="text-xs font-medium text-[#cbd5e1]">Section Content</span>
              <textarea
                rows={7}
                value={activeSection.body}
                onChange={(e) => updateActiveSection({ body: e.target.value })}
                placeholder="Leave blank to display title only."
                className="mt-1.5 w-full rounded-xl border border-[#94a3b8]/25 bg-[#040914] px-3.5 py-2.5 text-sm leading-relaxed text-white focus:border-[#38bdf8] focus:outline-none"
              />
            </label>

            <label className="mt-4 inline-flex items-center gap-2 text-sm text-[#e2e8f0]">
              <input
                type="checkbox"
                checked={activeSection.published}
                onChange={(e) => updateActiveSection({ published: e.target.checked })}
                className="h-4 w-4 rounded accent-[#2563eb]"
              />
              Published on /about
            </label>

            <div className="mt-6">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2563eb] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#38bdf8] hover:text-[#03050a] disabled:opacity-60"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                Save Section
              </button>
            </div>
          </form>
        </div>
      )}

      {tab === 'team' && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            {team.map((m) => (
              <div
                key={m.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-[#94a3b8]/20 bg-[#071122]/85 p-5"
              >
                <div>
                  <p className="font-display text-base font-bold text-white">{m.name}</p>
                  <p className="text-xs font-semibold text-[#38bdf8]">{m.role}</p>
                  {m.bio && <p className="mt-2 text-xs text-[#cbd5e1]">{m.bio}</p>}
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => setMemberForm(m)}
                    className="rounded-lg border border-[#94a3b8]/30 px-2.5 py-1 text-xs text-[#e2e8f0] hover:border-[#38bdf8]"
                  >
                    Edit
                  </button>
                  {!m.isFounder && (
                    <button
                      type="button"
                      aria-label={`Delete ${m.name}`}
                      onClick={() => handleDeleteMember(m.id)}
                      className="rounded-lg border border-rose-400/30 p-1.5 text-rose-300 hover:bg-rose-500/15"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSaveMember}
            className="rounded-2xl border border-[#94a3b8]/20 bg-[#071122]/85 p-6 lg:col-span-6"
          >
            <h2 className="font-display text-lg font-bold text-white">Add or Edit Team Member</h2>
            <div className="mt-4 space-y-3.5">
              <label className="block">
                <span className="text-xs font-medium text-[#cbd5e1]">Full Name</span>
                <input
                  type="text"
                  required
                  value={memberForm.name}
                  onChange={(e) => setMemberForm((p) => ({ ...p, name: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-[#94a3b8]/25 bg-[#040914] px-3.5 py-2 text-sm text-white"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-[#cbd5e1]">Role / Designation</span>
                <input
                  type="text"
                  required
                  value={memberForm.role}
                  onChange={(e) => setMemberForm((p) => ({ ...p, role: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-[#94a3b8]/25 bg-[#040914] px-3.5 py-2 text-sm text-white"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-[#cbd5e1]">Bio / Responsibilities</span>
                <textarea
                  rows={4}
                  value={memberForm.bio}
                  onChange={(e) => setMemberForm((p) => ({ ...p, bio: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-[#94a3b8]/25 bg-[#040914] px-3.5 py-2 text-sm text-white"
                />
              </label>
              <label className="inline-flex items-center gap-2 text-xs text-[#e2e8f0]">
                <input
                  type="checkbox"
                  checked={memberForm.published}
                  onChange={(e) => setMemberForm((p) => ({ ...p, published: e.target.checked }))}
                  className="h-4 w-4 accent-[#2563eb]"
                />
                Published
              </label>
            </div>
            <button
              type="submit"
              disabled={busy}
              className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2563eb] px-5 text-sm font-semibold text-white hover:bg-[#38bdf8] hover:text-[#03050a] disabled:opacity-60"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Save Member
            </button>
          </form>
        </div>
      )}

      {tab === 'milestones' && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            {milestones.map((m) => (
              <div
                key={m.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-[#94a3b8]/20 bg-[#071122]/85 p-5"
              >
                <div>
                  <p className="font-mono text-xs text-[#38bdf8]">
                    {m.period} · {m.group} · {m.status}
                  </p>
                  <p className="font-display mt-1 text-base font-bold text-white">{m.title}</p>
                  {m.description && <p className="mt-1.5 text-xs text-[#cbd5e1]">{m.description}</p>}
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => setMilestoneForm(m)}
                    className="rounded-lg border border-[#94a3b8]/30 px-2.5 py-1 text-xs text-[#e2e8f0] hover:border-[#38bdf8]"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${m.title}`}
                    onClick={() => handleDeleteMilestone(m.id)}
                    className="rounded-lg border border-rose-400/30 p-1.5 text-rose-300 hover:bg-rose-500/15"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSaveMilestone}
            className="rounded-2xl border border-[#94a3b8]/20 bg-[#071122]/85 p-6 lg:col-span-6"
          >
            <h2 className="font-display text-lg font-bold text-white">Add or Edit Milestone</h2>
            <div className="mt-4 space-y-3.5">
              <label className="block">
                <span className="text-xs font-medium text-[#cbd5e1]">Title</span>
                <input
                  type="text"
                  required
                  value={milestoneForm.title}
                  onChange={(e) => setMilestoneForm((p) => ({ ...p, title: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-[#94a3b8]/25 bg-[#040914] px-3.5 py-2 text-sm text-white"
                />
              </label>
              <div className="grid grid-cols-3 gap-3">
                <label className="block">
                  <span className="text-xs font-medium text-[#cbd5e1]">Period</span>
                  <input
                    type="text"
                    value={milestoneForm.period}
                    onChange={(e) => setMilestoneForm((p) => ({ ...p, period: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-[#94a3b8]/25 bg-[#040914] px-3 py-2 text-sm text-white"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[#cbd5e1]">Group</span>
                  <select
                    value={milestoneForm.group}
                    onChange={(e) =>
                      setMilestoneForm((p) => ({ ...p, group: e.target.value as MilestoneGroup }))
                    }
                    className="mt-1 w-full rounded-xl border border-[#94a3b8]/25 bg-[#040914] px-2.5 py-2 text-sm text-white"
                  >
                    <option value="current">current</option>
                    <option value="ongoing">ongoing</option>
                    <option value="upcoming">upcoming</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[#cbd5e1]">Status</span>
                  <select
                    value={milestoneForm.status}
                    onChange={(e) =>
                      setMilestoneForm((p) => ({ ...p, status: e.target.value as MilestoneStatus }))
                    }
                    className="mt-1 w-full rounded-xl border border-[#94a3b8]/25 bg-[#040914] px-2.5 py-2 text-sm text-white"
                  >
                    <option value="completed">completed</option>
                    <option value="in progress">in progress</option>
                    <option value="planned">planned</option>
                  </select>
                </label>
              </div>
              <label className="block">
                <span className="text-xs font-medium text-[#cbd5e1]">Description (optional)</span>
                <textarea
                  rows={3}
                  value={milestoneForm.description}
                  onChange={(e) =>
                    setMilestoneForm((p) => ({ ...p, description: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-[#94a3b8]/25 bg-[#040914] px-3.5 py-2 text-sm text-white"
                />
              </label>
              <label className="inline-flex items-center gap-2 text-xs text-[#e2e8f0]">
                <input
                  type="checkbox"
                  checked={milestoneForm.published}
                  onChange={(e) =>
                    setMilestoneForm((p) => ({ ...p, published: e.target.checked }))
                  }
                  className="h-4 w-4 accent-[#2563eb]"
                />
                Published
              </label>
            </div>
            <button
              type="submit"
              disabled={busy}
              className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2563eb] px-5 text-sm font-semibold text-white hover:bg-[#38bdf8] hover:text-[#03050a] disabled:opacity-60"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Save Milestone
            </button>
          </form>
        </div>
      )}

      {tab === 'social' && (
        <form
          onSubmit={handleSaveSocialLinks}
          className="mt-6 rounded-2xl border border-[#38bdf8]/25 bg-[#071122]/90 p-6 shadow-xl md:p-8"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-[#38bdf8] uppercase">
            Verified Social Profiles
          </p>
          <h2 className="font-display mt-1 text-xl font-bold text-white">
            Manage Social Media URLs &amp; Labels
          </h2>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#94a3b8]">
            Enter only verified HTTPS profile URLs. Leave a URL blank to hide that platform from
            the website and Organization SEO Schema. Changes update the homepage, footer, contact
            page, and structured data immediately.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {[
              {
                title: 'Instagram',
                labelKey: 'instagramHandle' as const,
                urlKey: 'instagramUrl' as const,
                labelPlaceholder: '@as_creative_hub88',
                urlPlaceholder: 'https://www.instagram.com/...',
              },
              {
                title: 'YouTube',
                labelKey: 'youtubeLabel' as const,
                urlKey: 'youtubeUrl' as const,
                labelPlaceholder: '@ASCreativeHub-s7k',
                urlPlaceholder: 'https://www.youtube.com/...',
              },
              {
                title: 'Facebook',
                labelKey: 'facebookLabel' as const,
                urlKey: 'facebookUrl' as const,
                labelPlaceholder: 'AS Creative Hub',
                urlPlaceholder: 'https://www.facebook.com/...',
              },
              {
                title: 'LinkedIn',
                labelKey: 'linkedinLabel' as const,
                urlKey: 'linkedinUrl' as const,
                labelPlaceholder: 'AS Creative Hub',
                urlPlaceholder: 'https://www.linkedin.com/...',
              },
            ].map(({ title, labelKey, urlKey, labelPlaceholder, urlPlaceholder }) => (
              <div
                key={title}
                className="space-y-3 rounded-2xl border border-[#94a3b8]/20 bg-[#040a16]/90 p-5"
              >
                <p className="font-display text-sm font-bold text-white">{title}</p>
                <label className="block">
                  <span className="text-xs font-medium text-[#cbd5e1]">Display Label / Handle</span>
                  <input
                    type="text"
                    maxLength={80}
                    value={socialForm[labelKey]}
                    placeholder={labelPlaceholder}
                    onChange={(e) =>
                      setSocialForm((prev) => ({ ...prev, [labelKey]: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-[#94a3b8]/25 bg-[#071122] px-3.5 py-2 text-sm text-white focus:border-[#38bdf8] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[#cbd5e1]">Profile URL (HTTPS)</span>
                  <input
                    type="url"
                    maxLength={500}
                    value={socialForm[urlKey]}
                    placeholder={urlPlaceholder}
                    onChange={(e) =>
                      setSocialForm((prev) => ({ ...prev, [urlKey]: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-[#94a3b8]/25 bg-[#071122] px-3.5 py-2 text-sm text-white focus:border-[#38bdf8] focus:outline-none"
                  />
                </label>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <button
              type="submit"
              disabled={busy}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2563eb] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#38bdf8] hover:text-[#03050a] disabled:opacity-60"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              Save Social Links
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
