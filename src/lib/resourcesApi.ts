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
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import {
  db,
  handleFirestoreError,
  isOfflineFirestoreError,
  OperationType,
  storage,
} from './firebase';
import { sanitizeDocId } from './firestoreApi';
import {
  formatBytes,
  isValidHttpsOrRelativeUrl,
  PremiumMemberRecord,
  ResourceBookmarkRecord,
  ResourceCategoryRecord,
  ResourceDownloadLogRecord,
  ResourceFileFormat,
  ResourceItemRecord,
  ResourceProgressRecord,
  ResourceSecretRecord,
  ResourceSection,
  StudentAccessRecord,
  validateResourceUploadFile,
} from '../utils/resourcesData';

// ------------------------------------------------------------------
// Public Catalog Reads (NEVER include protected URLs)
// ------------------------------------------------------------------
export async function fetchPublishedResources(
  section?: ResourceSection,
  maxItems = 100,
): Promise<ResourceItemRecord[]> {
  try {
    const col = collection(db, 'resourceItems');
    const q = section
      ? query(col, where('published', '==', true), where('section', '==', section), limit(maxItems))
      : query(col, where('published', '==', true), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ResourceItemRecord, 'id'>) }));
  } catch (error) {
    if (isOfflineFirestoreError(error)) return [];
    handleFirestoreError(error, OperationType.LIST, 'resourceItems');
  }
}

export async function fetchResourceItemById(id: string): Promise<ResourceItemRecord | null> {
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(id)) return null;
  try {
    const snap = await getDoc(doc(db, 'resourceItems', id));
    if (!snap.exists()) return null;
    return { id: snap.id, ...(snap.data() as Omit<ResourceItemRecord, 'id'>) };
  } catch (error) {
    if (isOfflineFirestoreError(error)) return null;
    handleFirestoreError(error, OperationType.GET, `resourceItems/${id}`);
  }
}

export async function fetchResourceCategories(): Promise<ResourceCategoryRecord[]> {
  try {
    const q = query(collection(db, 'resourceCategories'), limit(80));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ResourceCategoryRecord, 'id'>),
    }));
  } catch (error) {
    if (isOfflineFirestoreError(error)) return [];
    handleFirestoreError(error, OperationType.LIST, 'resourceCategories');
  }
}

// ------------------------------------------------------------------
// Protected Delivery Payload (enforced by Firestore Security Rules)
// ------------------------------------------------------------------
export async function fetchProtectedResourceSecret(
  resourceId: string,
): Promise<ResourceSecretRecord | null> {
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(resourceId)) return null;
  try {
    const snap = await getDoc(doc(db, 'resourceSecrets', resourceId));
    if (!snap.exists()) return null;
    return snap.data() as ResourceSecretRecord;
  } catch (error) {
    // Expected permission denied when user lacks premium membership or course enrollment
    const msg = error instanceof Error ? error.message : String(error);
    if (/permission-denied|insufficient permissions/i.test(msg)) return null;
    if (isOfflineFirestoreError(error)) return null;
    handleFirestoreError(error, OperationType.GET, `resourceSecrets/${resourceId}`);
  }
}

// ------------------------------------------------------------------
// Authenticated User Entitlements, Bookmarks & Progress
// ------------------------------------------------------------------
export async function fetchMyPremiumMembership(uid: string): Promise<PremiumMemberRecord | null> {
  try {
    const snap = await getDoc(doc(db, 'premiumMembers', uid));
    if (!snap.exists()) return null;
    return snap.data() as PremiumMemberRecord;
  } catch {
    return null;
  }
}

export async function fetchMyStudentAccess(uid: string): Promise<StudentAccessRecord | null> {
  try {
    const snap = await getDoc(doc(db, 'studentAccess', uid));
    if (!snap.exists()) return null;
    return snap.data() as StudentAccessRecord;
  } catch {
    return null;
  }
}

export async function fetchMyBookmarks(uid: string): Promise<ResourceBookmarkRecord[]> {
  try {
    const q = query(collection(db, 'users', uid, 'bookmarks'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as ResourceBookmarkRecord);
  } catch {
    return [];
  }
}

export async function addBookmark(
  uid: string,
  item: ResourceItemRecord,
): Promise<void> {
  const path = `users/${uid}/bookmarks/${item.id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'bookmarks', item.id), {
      resourceId: item.id,
      title: item.title.slice(0, 160),
      section: item.section,
      category: item.category.slice(0, 80),
      fileFormat: item.fileFormat,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeBookmark(uid: string, resourceId: string): Promise<void> {
  const path = `users/${uid}/bookmarks/${resourceId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'bookmarks', resourceId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchMyResourceProgress(uid: string): Promise<ResourceProgressRecord[]> {
  try {
    const q = query(collection(db, 'users', uid, 'resourceProgress'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as ResourceProgressRecord);
  } catch {
    return [];
  }
}

export async function setResourceProgressState(
  uid: string,
  item: Pick<ResourceItemRecord, 'id' | 'courseId'>,
  completed: boolean,
): Promise<void> {
  const path = `users/${uid}/resourceProgress/${item.id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'resourceProgress', item.id), {
      resourceId: item.id,
      courseId: (item.courseId || '').slice(0, 128),
      completed,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function logAuthorizedDownload(payload: {
  resourceId: string;
  resourceTitle: string;
  section: ResourceSection;
  userId: string;
  userEmail: string;
}): Promise<void> {
  const id = sanitizeDocId('dl');
  try {
    await setDoc(doc(db, 'resourceDownloadLogs', id), {
      resourceId: payload.resourceId,
      resourceTitle: payload.resourceTitle.slice(0, 160),
      section: payload.section,
      userId: payload.userId,
      userEmail: payload.userEmail.slice(0, 160),
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking audit log
  }
}

// ------------------------------------------------------------------
// Admin Operations
// ------------------------------------------------------------------
export async function fetchAllResourceItemsForAdmin(): Promise<ResourceItemRecord[]> {
  try {
    const q = query(collection(db, 'resourceItems'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ResourceItemRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'resourceItems');
  }
}

export async function fetchAllResourceSecretsForAdmin(): Promise<Record<string, ResourceSecretRecord>> {
  try {
    const q = query(collection(db, 'resourceSecrets'), limit(200));
    const snap = await getDocs(q);
    const map: Record<string, ResourceSecretRecord> = {};
    snap.docs.forEach((d) => {
      map[d.id] = d.data() as ResourceSecretRecord;
    });
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'resourceSecrets');
  }
}

export async function saveAdminResource(input: {
  id?: string;
  existingCreatedAt?: unknown;
  existingDownloadCount?: number;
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
  publishedDate: string;
  downloadUrl?: string;
  videoUrl?: string;
  storagePath?: string;
  accessInstructions?: string;
}): Promise<string> {
  if (!isValidHttpsOrRelativeUrl(input.thumbnailUrl)) {
    throw new Error('Thumbnail URL must start with https:// or /');
  }
  if (!isValidHttpsOrRelativeUrl(input.downloadUrl)) {
    throw new Error('Download URL must start with https:// or /');
  }
  if (input.videoUrl?.trim() && !isValidHttpsOrRelativeUrl(input.videoUrl)) {
    throw new Error('Video URL must start with https://');
  }

  const isNew = !input.id;
  const id = input.id || sanitizeDocId('res');
  const itemBody: Record<string, unknown> = {
    title: input.title.trim().slice(0, 160),
    description: input.description.trim().slice(0, 1000),
    section: input.section,
    category: input.category.trim().slice(0, 80),
    courseId: (input.courseId || '').trim().slice(0, 128),
    courseTitle: (input.courseTitle || '').trim().slice(0, 140),
    fileFormat: input.fileFormat,
    fileSize: (input.fileSize || '').trim().slice(0, 40),
    thumbnailUrl: (input.thumbnailUrl || '').trim().slice(0, 500),
    previewSummary: (input.previewSummary || '').trim().slice(0, 1200),
    published: Boolean(input.published),
    featured: Boolean(input.featured),
    downloadCount: typeof input.existingDownloadCount === 'number' ? input.existingDownloadCount : 0,
    publishedDate: input.publishedDate.trim().slice(0, 32) || new Date().toISOString().slice(0, 10),
    updatedAt: serverTimestamp(),
  };

  if (isNew) {
    itemBody.createdAt = serverTimestamp();
  } else if (input.existingCreatedAt) {
    itemBody.createdAt = input.existingCreatedAt;
  }

  const secretBody: Record<string, unknown> = {
    resourceId: id,
    section: input.section,
    courseId: (input.courseId || '').trim().slice(0, 128),
    downloadUrl: (input.downloadUrl || '').trim().slice(0, 800),
    videoUrl: (input.videoUrl || '').trim().slice(0, 800),
    storagePath: (input.storagePath || '').trim().slice(0, 400),
    accessInstructions: (input.accessInstructions || '').trim().slice(0, 600),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(doc(db, 'resourceItems', id), itemBody);
      await setDoc(doc(db, 'resourceSecrets', id), secretBody);
    } else {
      await updateDoc(doc(db, 'resourceItems', id), itemBody);
      await setDoc(doc(db, 'resourceSecrets', id), secretBody);
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `resourceItems/${id}`);
  }
}

export async function deleteAdminResource(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'resourceItems', id));
    await deleteDoc(doc(db, 'resourceSecrets', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `resourceItems/${id}`);
  }
}

export async function createAdminResourceCategory(input: {
  name: string;
  section: ResourceSection;
  description?: string;
}): Promise<string> {
  const id = sanitizeDocId('rcat');
  try {
    await setDoc(doc(db, 'resourceCategories', id), {
      name: input.name.trim().slice(0, 80),
      section: input.section,
      description: (input.description || '').trim().slice(0, 300),
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `resourceCategories/${id}`);
  }
}

export async function deleteAdminResourceCategory(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'resourceCategories', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `resourceCategories/${id}`);
  }
}

export async function fetchAllPremiumMembersForAdmin(): Promise<PremiumMemberRecord[]> {
  try {
    const q = query(collection(db, 'premiumMembers'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as PremiumMemberRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'premiumMembers');
  }
}

export async function saveAdminPremiumMember(input: {
  uid: string;
  email: string;
  displayName: string;
  plan: string;
  status: 'active' | 'expired' | 'revoked';
  expiresAtLabel?: string;
  existingGrantedAt?: unknown;
}): Promise<void> {
  const cleanUid = input.uid.trim();
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(cleanUid)) {
    throw new Error('Enter a valid Firebase User UID.');
  }
  const body: Record<string, unknown> = {
    uid: cleanUid,
    email: input.email.trim().slice(0, 160),
    displayName: input.displayName.trim().slice(0, 120),
    plan: input.plan.trim().slice(0, 60),
    status: input.status,
    expiresAtLabel: (input.expiresAtLabel || '').trim().slice(0, 40),
    grantedAt: input.existingGrantedAt || serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, 'premiumMembers', cleanUid), body);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `premiumMembers/${cleanUid}`);
  }
}

export async function deleteAdminPremiumMember(uid: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'premiumMembers', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `premiumMembers/${uid}`);
  }
}

export async function fetchAllStudentAccessForAdmin(): Promise<StudentAccessRecord[]> {
  try {
    const q = query(collection(db, 'studentAccess'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as StudentAccessRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'studentAccess');
  }
}

export async function saveAdminStudentAccess(input: {
  uid: string;
  email: string;
  displayName: string;
  status: 'active' | 'inactive';
  courseIds: string[];
}): Promise<void> {
  const cleanUid = input.uid.trim();
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(cleanUid)) {
    throw new Error('Enter a valid Firebase User UID.');
  }
  try {
    await setDoc(doc(db, 'studentAccess', cleanUid), {
      uid: cleanUid,
      email: input.email.trim().slice(0, 160),
      displayName: input.displayName.trim().slice(0, 120),
      status: input.status,
      courseIds: input.courseIds.slice(0, 30),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `studentAccess/${cleanUid}`);
  }
}

export async function deleteAdminStudentAccess(uid: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'studentAccess', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `studentAccess/${uid}`);
  }
}

export async function fetchDownloadLogsForAdmin(
  maxItems = 200,
): Promise<ResourceDownloadLogRecord[]> {
  try {
    const q = query(collection(db, 'resourceDownloadLogs'), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ResourceDownloadLogRecord, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'resourceDownloadLogs');
  }
}

export async function uploadResourceBinary(
  file: File,
  section: ResourceSection,
): Promise<{ downloadUrl: string; storagePath: string; fileSize: string; inferredFormat: ResourceFileFormat }> {
  const check = validateResourceUploadFile(file);
  if (!check.ok) {
    throw new Error(check.error);
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120);
  const storagePath = `resources/${section}/${Date.now()}_${safeName}`;
  const storageRef = ref(storage, storagePath);
  try {
    const snapshot = await uploadBytes(storageRef, file, {
      contentType: file.type || undefined,
    });
    const downloadUrl = await getDownloadURL(snapshot.ref);
    return {
      downloadUrl,
      storagePath,
      fileSize: formatBytes(file.size),
      inferredFormat: check.inferredFormat,
    };
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    if (/storage\/unauthorized|not found|bucket|cors|network|retry-limit/i.test(msg)) {
      throw new Error(
        'Direct file upload requires Firebase Storage to be enabled with storage rules in Firebase Console. You can still attach a secure HTTPS file URL below.',
      );
    }
    throw new Error(msg || 'File upload failed.');
  }
}
