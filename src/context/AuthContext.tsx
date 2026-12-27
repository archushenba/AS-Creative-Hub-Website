import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore/lite';
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isBootstrappedAdminEmail,
  OperationType,
} from '../lib/firebase';
import { UserProfileDoc } from '../lib/firestoreApi';

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  profile: UserProfileDoc | null;
  isAdmin: boolean;
  authError: string | null;
  signInWithGoogle: (preferredRole?: 'student' | 'client') => Promise<void>;
  signOutUser: () => Promise<void>;
  updateProfileDetails: (updates: {
    displayName: string;
    phone?: string;
    businessName?: string;
  }) => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileDoc | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const loadUserRecord = useCallback(async (firebaseUser: User, preferredRole: 'student' | 'client' = 'student') => {
    const adminByEmail = Boolean(
      firebaseUser.emailVerified && isBootstrappedAdminEmail(firebaseUser.email),
    );
    let adminGrant = adminByEmail;

    if (!adminGrant && firebaseUser.emailVerified) {
      try {
        const grantSnap = await getDoc(doc(db, 'admins', firebaseUser.uid));
        adminGrant = grantSnap.exists();
      } catch {
        adminGrant = false;
      }
    }
    setIsAdmin(adminGrant);

    const profileRef = doc(db, 'users', firebaseUser.uid);
    try {
      const snap = await getDoc(profileRef);
      if (snap.exists()) {
        setProfile(snap.data() as UserProfileDoc);
      } else if (firebaseUser.emailVerified && firebaseUser.email) {
        const freshProfile: Record<string, unknown> = {
          uid: firebaseUser.uid,
          displayName: (firebaseUser.displayName || firebaseUser.email.split('@')[0] || 'Member').slice(0, 120),
          email: firebaseUser.email.slice(0, 160),
          role: preferredRole,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        await setDoc(profileRef, freshProfile);
        setProfile({
          uid: firebaseUser.uid,
          displayName: String(freshProfile.displayName),
          email: String(freshProfile.email),
          role: preferredRole,
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `users/${firebaseUser.uid}`);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        try {
          await loadUserRecord(nextUser);
        } catch (err) {
          setAuthError(err instanceof Error ? 'Signed in, but could not load profile.' : 'Authentication sync error.');
        }
      } else {
        setProfile(null);
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, [loadUserRecord]);

  const signInWithGoogle = useCallback(async (preferredRole: 'student' | 'client' = 'student') => {
    setAuthError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      await loadUserRecord(cred.user, preferredRole);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to complete Google sign-in.';
      if (!message.includes('popup-closed-by-user')) {
        setAuthError('Sign-in could not be completed. Please allow popups and try again.');
      }
    }
  }, [loadUserRecord]);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  const updateProfileDetails = useCallback(
    async (updates: { displayName: string; phone?: string; businessName?: string }) => {
      if (!user || !profile) return;
      const cleanName = updates.displayName.trim().slice(0, 120);
      if (!cleanName) throw new Error('Display name is required.');
      const payload: Record<string, unknown> = {
        uid: profile.uid,
        displayName: cleanName,
        email: profile.email,
        role: profile.role,
        phone: (updates.phone ?? '').trim().slice(0, 32),
        businessName: (updates.businessName ?? '').trim().slice(0, 120),
        createdAt: profile.createdAt ?? serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      try {
        await updateDoc(doc(db, 'users', user.uid), payload);
        setProfile({
          ...profile,
          displayName: cleanName,
          phone: String(payload.phone),
          businessName: String(payload.businessName),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [user, profile],
  );

  return (
    <AuthContext.Provider
      value={{
        authReady,
        user,
        profile,
        isAdmin,
        authError,
        signInWithGoogle,
        signOutUser,
        updateProfileDetails,
        clearAuthError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }
  return ctx;
}
