import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore/lite';
import { db, handleFirestoreError, isOfflineFirestoreError, OperationType } from './firebase';

export interface SiteSettingsDoc {
  id: string;
  brandName: string;
  tagline: string;
  slogan: string;
  email: string;
  instagramHandle?: string;
  instagramUrl?: string;
  youtubeLabel?: string;
  youtubeUrl?: string;
  facebookLabel?: string;
  facebookUrl?: string;
  linkedinLabel?: string;
  linkedinUrl?: string;
  whatsappNumber?: string;
  mission?: string;
  vision?: string;
  announcement?: string;
}

export interface UserProfileDoc {
  uid: string;
  displayName: string;
  email: string;
  phone?: string;
  businessName?: string;
  role: 'student' | 'client';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ServiceDoc {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  deliverables: string;
  startingPrice?: string;
}

export interface PortfolioDoc {
  id: string;
  title: string;
  client?: string;
  category: string;
  year: string;
  role?: string;
  summary: string;
  challenge?: string;
  imageUrl?: string;
  beforeImageUrl?: string;
  videoUrl?: string;
}

export interface CourseDoc {
  id: string;
  number: string;
  title: string;
  track: string;
  description: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  duration?: string;
  fees?: string;
  schedule?: string;
  mode?: string;
  certificateInfo?: string;
  featured?: boolean;
  upcoming?: boolean;
}

export interface EnrollmentDoc {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  courseId: string;
  courseTitle: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  status: 'pending' | 'active' | 'completed' | 'withdrawn';
  progressPercent: number;
  notes?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AssignmentDoc {
  id: string;
  courseId: string;
  courseTitle: string;
  title: string;
  description: string;
  kind: 'assignment' | 'material' | 'quiz';
  dueLabel?: string;
  resourceUrl?: string;
}

export interface CertificateDoc {
  certId: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  issueDate: string;
  status: 'verified' | 'revoked';
  issuedBy: string;
}

export interface InquiryDoc {
  id: string;
  ownerId: string;
  fullName: string;
  email: string;
  phone?: string;
  businessName?: string;
  service: string;
  description: string;
  budgetRange?: string;
  deadline?: string;
  referenceFileName?: string;
  referenceFileSize?: number;
  additionalNotes?: string;
  status: 'submitted' | 'reviewing' | 'quoted' | 'in_progress' | 'completed' | 'archived';
  quotationText?: string;
  invoiceStatus: 'none' | 'issued' | 'paid';
  paymentStatus: 'unpaid' | 'partial' | 'paid';
  deliveryNote?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ArticleDoc {
  id: string;
  title: string;
  category: string;
  summary: string;
  body: string;
  readTime?: string;
  author?: string;
  downloadLabel?: string;
  downloadUrl?: string;
  published: boolean;
}

export interface TestimonialDoc {
  id: string;
  author: string;
  role?: string;
  organization?: string;
  kind: 'client' | 'student';
  quote: string;
  approved: boolean;
}

export interface PackageDoc {
  id: string;
  name: string;
  category: string;
  tagline?: string;
  priceLabel: string;
  turnaround?: string;
  highlightsText?: string;
  servicePreset?: string;
  recommended?: boolean;
}

export interface FaqDoc {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface MediaDoc {
  id: string;
  title: string;
  url: string;
  alt?: string;
  mediaType: 'image' | 'video';
  category?: string;
}

export interface AnnouncementDoc {
  id: string;
  title: string;
  body: string;
}

export function sanitizeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

export function cleanOptionalString(value: string | undefined, maxLen: number): string {
  return (value ?? '').trim().slice(0, maxLen);
}

export function isSafeUrl(url?: string): boolean {
  if (!url) return true;
  const trimmed = url.trim();
  if (!trimmed) return true;
  return trimmed.startsWith('https://') || trimmed.startsWith('/');
}

export function getReadableFirebaseError(err: unknown): string {
  if (err instanceof Error) {
    try {
      const parsed = JSON.parse(err.message);
      if (parsed?.error) {
        if (String(parsed.error).includes('Quota exceeded')) {
          return 'Daily database quota reached. Please try again after midnight Pacific time.';
        }
        if (String(parsed.error).includes('insufficient permissions')) {
          return 'You do not have permission for this action.';
        }
        return String(parsed.error);
      }
    } catch {
      return err.message;
    }
  }
  return 'Something went wrong. Please try again.';
}

// ------------------------------------------------------------------
// Public Reads
// ------------------------------------------------------------------
export async function fetchSiteSettings(): Promise<SiteSettingsDoc | null> {
  const path = 'settings/main';
  try {
    const snap = await getDoc(doc(db, 'settings', 'main'));
    if (!snap.exists()) return null;
    return { id: snap.id, ...(snap.data() as Omit<SiteSettingsDoc, 'id'>) };
  } catch (error) {
    if (isOfflineFirestoreError(error)) return null;
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchCollectionPublic<T>(name: string, maxItems = 50): Promise<(T & { id: string })[]> {
  try {
    const q = query(collection(db, name), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as T) }));
  } catch (error) {
    if (isOfflineFirestoreError(error)) return [];
    handleFirestoreError(error, OperationType.LIST, name);
  }
}

export async function fetchPublishedArticles(): Promise<ArticleDoc[]> {
  try {
    const q = query(collection(db, 'articles'), where('published', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ArticleDoc, 'id'>) }));
  } catch (error) {
    if (isOfflineFirestoreError(error)) return [];
    handleFirestoreError(error, OperationType.LIST, 'articles');
  }
}

export async function fetchApprovedTestimonials(): Promise<TestimonialDoc[]> {
  try {
    const q = query(collection(db, 'testimonials'), where('approved', '==', true), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TestimonialDoc, 'id'>) }));
  } catch (error) {
    if (isOfflineFirestoreError(error)) return [];
    handleFirestoreError(error, OperationType.LIST, 'testimonials');
  }
}

export async function verifyCertificateById(certId: string): Promise<CertificateDoc | null> {
  const cleanId = certId.trim();
  if (!/^[a-zA-Z0-9_-]{1,64}$/.test(cleanId)) return null;
  const path = `certificates/${cleanId}`;
  try {
    const snap = await getDoc(doc(db, 'certificates', cleanId));
    if (!snap.exists()) return null;
    return snap.data() as CertificateDoc;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

// ------------------------------------------------------------------
// User / Student / Client Operations
// ------------------------------------------------------------------
export async function submitInquiryToDb(
  payload: {
    ownerId: string;
    fullName: string;
    email: string;
    phone?: string;
    businessName?: string;
    service: string;
    description: string;
    budgetRange?: string;
    deadline?: string;
    referenceFileName?: string;
    referenceFileSize?: number;
    additionalNotes?: string;
  },
): Promise<string> {
  const id = sanitizeDocId('inq');
  const path = `inquiries/${id}`;
  const docBody: Record<string, unknown> = {
    ownerId: payload.ownerId,
    fullName: payload.fullName.trim().slice(0, 120),
    email: payload.email.trim().slice(0, 160),
    service: payload.service.trim().slice(0, 160),
    description: payload.description.trim().slice(0, 2000),
    status: 'submitted',
    invoiceStatus: 'none',
    paymentStatus: 'unpaid',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (payload.phone?.trim()) docBody.phone = payload.phone.trim().slice(0, 32);
  if (payload.businessName?.trim()) docBody.businessName = payload.businessName.trim().slice(0, 120);
  if (payload.budgetRange?.trim()) docBody.budgetRange = payload.budgetRange.trim().slice(0, 80);
  if (payload.deadline?.trim()) docBody.deadline = payload.deadline.trim().slice(0, 60);
  if (payload.referenceFileName?.trim()) docBody.referenceFileName = payload.referenceFileName.trim().slice(0, 180);
  if (typeof payload.referenceFileSize === 'number' && payload.referenceFileSize >= 0) {
    docBody.referenceFileSize = Math.min(Math.round(payload.referenceFileSize), 10485760);
  }
  if (payload.additionalNotes?.trim()) docBody.additionalNotes = payload.additionalNotes.trim().slice(0, 600);

  try {
    await setDoc(doc(db, 'inquiries', id), docBody);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchMyInquiries(uid: string): Promise<InquiryDoc[]> {
  try {
    const q = query(collection(db, 'inquiries'), where('ownerId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<InquiryDoc, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'inquiries');
  }
}

export async function createEnrollment(payload: {
  studentId: string;
  studentName: string;
  studentEmail: string;
  courseId: string;
  courseTitle: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  notes?: string;
}): Promise<string> {
  const id = sanitizeDocId('enr');
  const path = `enrollments/${id}`;
  const docBody: Record<string, unknown> = {
    studentId: payload.studentId,
    studentName: payload.studentName.trim().slice(0, 120),
    studentEmail: payload.studentEmail.trim().slice(0, 160),
    courseId: payload.courseId.trim().slice(0, 128),
    courseTitle: payload.courseTitle.trim().slice(0, 140),
    level: payload.level,
    status: 'pending',
    progressPercent: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (payload.notes?.trim()) docBody.notes = payload.notes.trim().slice(0, 500);

  try {
    await setDoc(doc(db, 'enrollments', id), docBody);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchMyEnrollments(uid: string): Promise<EnrollmentDoc[]> {
  try {
    const q = query(collection(db, 'enrollments'), where('studentId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EnrollmentDoc, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'enrollments');
  }
}

export async function fetchMyCertificates(uid: string): Promise<CertificateDoc[]> {
  try {
    const q = query(collection(db, 'certificates'), where('studentId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as CertificateDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'certificates');
  }
}

// ------------------------------------------------------------------
// Admin Operations
// ------------------------------------------------------------------
export async function fetchAdminCounts() {
  const names = ['users', 'services', 'portfolio', 'courses', 'enrollments', 'inquiries', 'certificates', 'articles', 'testimonials'] as const;
  const entries = await Promise.all(
    names.map(async (name) => {
      try {
        const snap = await getDocs(query(collection(db, name), limit(500)));
        return [name, snap.size] as const;
      } catch {
        return [name, 0] as const;
      }
    }),
  );
  return Object.fromEntries(entries) as Record<(typeof names)[number], number>;
}

export async function saveAdminDoc(
  collectionName: string,
  id: string,
  data: Record<string, unknown>,
  isNew: boolean,
): Promise<void> {
  const path = `${collectionName}/${id}`;
  try {
    if (isNew) {
      await setDoc(doc(db, collectionName, id), data);
    } else {
      await updateDoc(doc(db, collectionName, id), data);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteAdminDoc(collectionName: string, id: string): Promise<void> {
  const path = `${collectionName}/${id}`;
  try {
    await deleteDoc(doc(db, collectionName, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAllForAdmin<T>(collectionName: string, maxItems = 100): Promise<(T & { id: string })[]> {
  try {
    const q = query(collection(db, collectionName), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as T) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, collectionName);
  }
}
