export type ResourceSection = 'premium' | 'student';
export type ResourceFileFormat = 'PDF' | 'ZIP' | 'IMAGE' | 'VIDEO' | 'CANVA' | 'DOC' | 'CODE';

export const RESOURCE_BRAND = {
  name: 'AS Creative Hub',
  established: '2026',
  location: 'Kovilpatti, Tamil Nadu, India',
  heroHeading: 'Resources',
  heroTitle: 'Unlock Your Knowledge. Elevate Your Skills.',
  heroDescription:
    'Explore exclusive professional resources, educational materials and learning content from AS Creative Hub.',
} as const;

export const PREMIUM_RESOURCE_CATEGORIES = [
  'Premium E-Books',
  'Advanced PDF Guides',
  'Professional Templates',
  'Canva Templates',
  'AI Prompt Collections',
  'Freelancing Documents',
  'Business Templates',
  'Resume & Portfolio Kits',
  'Marketing Resources',
  'Advanced Tutorials',
  'Project Source Files',
  'Exclusive Learning Materials',
] as const;

export const STUDENT_RESOURCE_CATEGORIES = [
  'Course-wise Study Materials',
  'Class Notes',
  'Recorded Class Videos',
  'Assignment Materials',
  'Practical Exercises',
  'Project Files',
  'Practice Questions',
  'Coding Resources',
  'Course PDFs',
  'Student Worksheets',
  'Assessment Materials',
  'Course Completion Guides',
] as const;

export const RESOURCE_FILE_FORMATS: ResourceFileFormat[] = [
  'PDF',
  'ZIP',
  'IMAGE',
  'VIDEO',
  'CANVA',
  'DOC',
  'CODE',
];

export const ALLOWED_UPLOAD_EXTENSIONS = [
  '.pdf',
  '.zip',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.svg',
] as const;

export const ALLOWED_UPLOAD_MIME_TYPES = [
  'application/pdf',
  'application/zip',
  'application/x-zip-compressed',
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/svg+xml',
] as const;

export const MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // 25 MB

export interface ResourceItemRecord {
  id: string;
  title: string;
  description: string;
  section: ResourceSection;
  category: string;
  courseId?: string;
  courseTitle?: string;
  fileFormat: ResourceFileFormat;
  fileSize?: string;
  thumbnailUrl?: string;
  previewSummary?: string;
  published: boolean;
  featured: boolean;
  downloadCount: number;
  publishedDate: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ResourceSecretRecord {
  resourceId: string;
  section: ResourceSection;
  courseId?: string;
  downloadUrl?: string;
  videoUrl?: string;
  storagePath?: string;
  accessInstructions?: string;
  updatedAt?: unknown;
}

export interface ResourceCategoryRecord {
  id: string;
  name: string;
  section: ResourceSection;
  description?: string;
  createdAt?: unknown;
}

export interface PremiumMemberRecord {
  uid: string;
  email: string;
  displayName: string;
  plan: string;
  status: 'active' | 'expired' | 'revoked';
  expiresAtLabel?: string;
  grantedAt?: unknown;
  updatedAt?: unknown;
}

export interface StudentAccessRecord {
  uid: string;
  email: string;
  displayName: string;
  status: 'active' | 'inactive';
  courseIds: string[];
  updatedAt?: unknown;
}

export interface ResourceBookmarkRecord {
  resourceId: string;
  title: string;
  section: ResourceSection;
  category: string;
  fileFormat: string;
  createdAt?: unknown;
}

export interface ResourceProgressRecord {
  resourceId: string;
  courseId?: string;
  completed: boolean;
  updatedAt?: unknown;
}

export interface ResourceDownloadLogRecord {
  id: string;
  resourceId: string;
  resourceTitle: string;
  section: ResourceSection;
  userId: string;
  userEmail: string;
  createdAt?: unknown;
}

export function isValidHttpsOrRelativeUrl(raw?: string): boolean {
  if (!raw || !raw.trim()) return true;
  const trimmed = raw.trim();
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateResourceUploadFile(file: {
  name: string;
  size: number;
  type: string;
}): { ok: true; inferredFormat: ResourceFileFormat } | { ok: false; error: string } {
  const lowerName = file.name.trim().toLowerCase();
  const hasAllowedExt = ALLOWED_UPLOAD_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  if (!hasAllowedExt) {
    return {
      ok: false,
      error: 'Only PDF, ZIP, PNG, JPG, JPEG, WEBP, or SVG files are allowed.',
    };
  }
  if (file.type && !ALLOWED_UPLOAD_MIME_TYPES.includes(file.type as (typeof ALLOWED_UPLOAD_MIME_TYPES)[number])) {
    return {
      ok: false,
      error: 'Unsupported file MIME type. Please upload a valid PDF, ZIP, or image.',
    };
  }
  if (file.size <= 0) {
    return { ok: false, error: 'Selected file is empty.' };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, error: 'File size exceeds the 25 MB upload limit.' };
  }
  if (lowerName.endsWith('.pdf')) return { ok: true, inferredFormat: 'PDF' };
  if (lowerName.endsWith('.zip')) return { ok: true, inferredFormat: 'ZIP' };
  return { ok: true, inferredFormat: 'IMAGE' };
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function getVideoEmbedUrl(rawUrl?: string): string | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  try {
    const u = new URL(rawUrl.trim());
    if (u.protocol !== 'https:') return null;
    const host = u.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const id = u.searchParams.get('v');
      if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        return `https://www.youtube-nocookie.com/embed/${id}`;
      }
      const parts = u.pathname.split('/').filter(Boolean);
      if ((parts[0] === 'embed' || parts[0] === 'shorts') && parts[1]) {
        return `https://www.youtube-nocookie.com/embed/${parts[1]}`;
      }
    }
    if (host === 'youtu.be') {
      const id = u.pathname.replace(/^\/+/, '').split('/')[0];
      if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        return `https://www.youtube-nocookie.com/embed/${id}`;
      }
    }
    if (host === 'vimeo.com') {
      const id = u.pathname.replace(/^\/+/, '').split('/')[0];
      if (id && /^\d{4,15}$/.test(id)) {
        return `https://player.vimeo.com/video/${id}`;
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function mergeResourceCategories(
  section: ResourceSection,
  customCategories: ResourceCategoryRecord[],
): string[] {
  const base =
    section === 'premium' ? [...PREMIUM_RESOURCE_CATEGORIES] : [...STUDENT_RESOURCE_CATEGORIES];
  const seen = new Set(base.map((c) => c.toLowerCase()));
  for (const item of customCategories) {
    if (item.section === section && item.name.trim() && !seen.has(item.name.trim().toLowerCase())) {
      seen.add(item.name.trim().toLowerCase());
      base.push(item.name.trim() as never);
    }
  }
  return base;
}

export interface ResourceFilterOptions {
  section?: ResourceSection;
  category?: string;
  courseId?: string;
  fileFormat?: string;
  search?: string;
  featuredOnly?: boolean;
  bookmarkedIds?: Set<string>;
  bookmarkedOnly?: boolean;
  sort?: 'recent' | 'popular' | 'title';
}

export function filterResources(
  items: ResourceItemRecord[],
  opts: ResourceFilterOptions,
): ResourceItemRecord[] {
  const q = (opts.search || '').trim().toLowerCase();
  const filtered = items.filter((item) => {
    if (opts.section && item.section !== opts.section) return false;
    if (opts.category && opts.category !== 'All' && item.category !== opts.category) return false;
    if (opts.courseId && opts.courseId !== 'All' && (item.courseId || '') !== opts.courseId) {
      return false;
    }
    if (opts.fileFormat && opts.fileFormat !== 'All' && item.fileFormat !== opts.fileFormat) {
      return false;
    }
    if (opts.featuredOnly && !item.featured) return false;
    if (opts.bookmarkedOnly && (!opts.bookmarkedIds || !opts.bookmarkedIds.has(item.id))) {
      return false;
    }
    if (!q) return true;
    const hay = `${item.title} ${item.description} ${item.category} ${item.courseTitle || ''} ${item.fileFormat}`.toLowerCase();
    return hay.includes(q);
  });

  const sorted = [...filtered];
  if (opts.sort === 'popular') {
    sorted.sort((a, b) => (b.downloadCount || 0) - (a.downloadCount || 0));
  } else if (opts.sort === 'title') {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    sorted.sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
  }
  return sorted;
}

export function canAccessResource(
  item: Pick<ResourceItemRecord, 'section' | 'courseId'>,
  access: {
    isAdmin: boolean;
    hasActivePremium: boolean;
    studentAccessStatus: 'active' | 'inactive' | 'none';
    enrolledCourseIds: string[];
  },
): { allowed: boolean; reason: string } {
  if (access.isAdmin) return { allowed: true, reason: 'Admin access' };
  if (item.section === 'premium') {
    return access.hasActivePremium
      ? { allowed: true, reason: 'Active Premium membership' }
      : { allowed: false, reason: 'Requires an active AS Creative Hub Premium membership.' };
  }
  if (access.studentAccessStatus !== 'active') {
    return {
      allowed: false,
      reason: 'Requires a verified student account enrolled in the relevant course.',
    };
  }
  if (!item.courseId) {
    return { allowed: true, reason: 'Verified student access' };
  }
  return access.enrolledCourseIds.includes(item.courseId)
    ? { allowed: true, reason: 'Enrolled in course' }
    : {
        allowed: false,
        reason: 'This resource is restricted to students enrolled in the linked course.',
      };
}

export function computeCourseProgress(
  items: ResourceItemRecord[],
  completedIds: Set<string>,
): { completed: number; total: number; percent: number } {
  const total = items.length;
  if (total === 0) return { completed: 0, total: 0, percent: 0 };
  const completed = items.filter((item) => completedIds.has(item.id)).length;
  return {
    completed,
    total,
    percent: Math.round((completed / total) * 100),
  };
}
