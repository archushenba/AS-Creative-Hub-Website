import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore/lite';
import { AboutSectionDoc, MilestoneDoc, TeamMemberDoc } from '../utils/aboutData';
import { db } from './firebase';
import { sanitizeDocId, SiteSettingsDoc } from './firestoreApi';

export async function fetchPublicAboutSections(): Promise<AboutSectionDoc[]> {
  try {
    const q = query(collection(db, 'aboutSections'), where('published', '==', true), limit(25));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ ...(d.data() as AboutSectionDoc), id: d.id as AboutSectionDoc['id'] }));
  } catch {
    return [];
  }
}

export async function fetchAllAboutSectionsAdmin(): Promise<AboutSectionDoc[]> {
  const snap = await getDocs(query(collection(db, 'aboutSections'), limit(25)));
  return snap.docs.map((d) => ({ ...(d.data() as AboutSectionDoc), id: d.id as AboutSectionDoc['id'] }));
}

export async function saveAboutSectionAdmin(section: AboutSectionDoc): Promise<void> {
  const docId = sanitizeDocId(section.id);
  const payload: Record<string, unknown> = {
    order: section.order,
    title: section.title.trim(),
    body: section.body.trim(),
    published: section.published,
    updatedAt: serverTimestamp(),
  };
  if (section.badge?.trim()) {
    payload.badge = section.badge.trim();
  }
  await setDoc(doc(db, 'aboutSections', docId), payload);
}

export async function fetchPublicTeamMembers(): Promise<TeamMemberDoc[]> {
  try {
    const q = query(collection(db, 'teamMembers'), where('published', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ ...(d.data() as TeamMemberDoc), id: d.id }))
      .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  } catch {
    return [];
  }
}

export async function fetchAllTeamMembersAdmin(): Promise<TeamMemberDoc[]> {
  const snap = await getDocs(query(collection(db, 'teamMembers'), limit(50)));
  return snap.docs
    .map((d) => ({ ...(d.data() as TeamMemberDoc), id: d.id }))
    .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
}

export async function saveTeamMemberAdmin(member: TeamMemberDoc): Promise<void> {
  const docId = sanitizeDocId(member.id || member.name);
  await setDoc(doc(db, 'teamMembers', docId), {
    name: member.name.trim(),
    role: member.role.trim(),
    bio: member.bio.trim(),
    initials: member.initials.trim().slice(0, 4).toUpperCase(),
    isFounder: Boolean(member.isFounder),
    displayOrder: Number.isFinite(member.displayOrder) ? Math.max(0, Math.round(member.displayOrder)) : 1,
    published: Boolean(member.published),
    updatedAt: serverTimestamp(),
  });
}

export async function deleteTeamMemberAdmin(id: string): Promise<void> {
  await deleteDoc(doc(db, 'teamMembers', sanitizeDocId(id)));
}

export async function fetchPublicMilestones(): Promise<MilestoneDoc[]> {
  try {
    const q = query(collection(db, 'milestones'), where('published', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ ...(d.data() as MilestoneDoc), id: d.id }))
      .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  } catch {
    return [];
  }
}

export async function fetchAllMilestonesAdmin(): Promise<MilestoneDoc[]> {
  const snap = await getDocs(query(collection(db, 'milestones'), limit(50)));
  return snap.docs
    .map((d) => ({ ...(d.data() as MilestoneDoc), id: d.id }))
    .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
}

export async function saveMilestoneAdmin(milestone: MilestoneDoc): Promise<void> {
  const docId = sanitizeDocId(milestone.id || milestone.title);
  await setDoc(doc(db, 'milestones', docId), {
    title: milestone.title.trim(),
    period: milestone.period.trim(),
    group: milestone.group,
    status: milestone.status,
    description: milestone.description.trim(),
    displayOrder: Number.isFinite(milestone.displayOrder) ? Math.max(0, Math.round(milestone.displayOrder)) : 1,
    published: Boolean(milestone.published),
    updatedAt: serverTimestamp(),
  });
}

export async function deleteMilestoneAdmin(id: string): Promise<void> {
  await deleteDoc(doc(db, 'milestones', sanitizeDocId(id)));
}

export async function saveSiteSettingsAdmin(
  settings: Omit<SiteSettingsDoc, 'id'>,
): Promise<SiteSettingsDoc> {
  const payload = {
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
  };
  await setDoc(doc(db, 'settings', 'main'), payload);
  return {
    id: 'main',
    brandName: payload.brandName,
    tagline: payload.tagline,
    slogan: payload.slogan,
    email: payload.email,
    instagramHandle: payload.instagramHandle,
    instagramUrl: payload.instagramUrl,
    youtubeLabel: payload.youtubeLabel,
    youtubeUrl: payload.youtubeUrl,
    facebookLabel: payload.facebookLabel,
    facebookUrl: payload.facebookUrl,
    linkedinLabel: payload.linkedinLabel,
    linkedinUrl: payload.linkedinUrl,
    whatsappNumber: payload.whatsappNumber,
    mission: payload.mission,
    vision: payload.vision,
    announcement: payload.announcement,
  };
}
