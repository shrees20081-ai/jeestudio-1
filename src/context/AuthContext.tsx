import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { trackGa4Event } from '../services/ga4';
import {
  AdminUserOverview,
  BookmarkRecord,
  DownloadRecord,
  MaterialRequestInput,
  StudentClass,
  StudentProfile,
  StudyMaterial,
} from '../types';
import {
  normalizeAdminEmail,
  validateAdminLoginInput,
} from '../utils/adminAuth';
import {
  buildBlueprintSafeUserFields,
  formatStudentAuthError,
  isStudentAccountComplete,
  isTimestampLike,
  isValidCity,
  isValidMobileNumber,
  isValidStudentClass,
  needsUserProfileMigration,
} from '../utils/studentAuth';
import { apiUrl } from '../utils/apiUrl';

export interface PendingAction {
  type: 'download' | 'bookmark' | 'return';
  material?: StudyMaterial;
}

export interface EmailSignUpInput {
  name: string;
  email: string;
  mobileNumber: string;
  studentClass: StudentClass;
  city: string;
  password: string;
}

export interface GoogleCompletionInput {
  mobileNumber: string;
  studentClass?: StudentClass;
  city?: string;
}

export type SignInModalStep = 'auth' | 'complete-google-profile';

export interface AdminUserWithDownloads extends AdminUserOverview {
  downloads: DownloadRecord[];
  isAdminAccount?: boolean;
}

interface AuthContextValue {
  user: User | null;
  studentProfile: StudentProfile | null;
  authReady: boolean;
  authBusy: boolean;
  authError: string | null;
  isAdmin: boolean;
  adminChecked: boolean;
  adminToken: string | null;
  adminUsername: string | null;
  adminSetupRequired: boolean;
  adminEnvManaged: boolean;
  downloads: DownloadRecord[];
  bookmarks: BookmarkRecord[];
  lockerLoading: boolean;
  pendingAction: PendingAction | null;
  signInModalOpen: boolean;
  signInStep: SignInModalStep;
  recentRedirectMaterialId: string | null;
  clearRedirectNotice: () => void;
  setReturnHandler: (
    handler: ((material: StudyMaterial, actionType: PendingAction['type']) => void) | null,
  ) => void;
  setAuthRouteHandler: (
    handler: ((step: SignInModalStep, material?: StudyMaterial) => void) | null,
  ) => void;
  setPostSignupDownloadHandler: (
    handler: ((material?: StudyMaterial, actionType?: PendingAction['type']) => void) | null,
  ) => void;
  setPendingMaterialResolver: (
    resolver: ((slugOrId: string) => StudyMaterial | undefined) | null,
  ) => void;
  openSignInModal: (action?: PendingAction) => void;
  closeSignInModal: () => void;
  clearAuthError: () => void;
  setPendingMaterialFromRoute: (material: StudyMaterial | undefined) => void;
  signInWithGoogle: () => Promise<void>;
  signUpWithEmail: (input: EmailSignUpInput) => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signInAsAdminWithEmail: (email: string, password: string) => Promise<void>;
  claimAdminPassword: (email: string, password: string) => Promise<void>;
  configureAdminPassword: (newPassword: string) => Promise<void>;
  sendStudentPasswordReset: (email: string) => Promise<void>;
  fetchAdminUsersWithDownloads: () => Promise<AdminUserWithDownloads[]>;
  completeGoogleOnboarding: (input: GoogleCompletionInput) => Promise<void>;
  signOutUser: () => Promise<void>;
  downloadMaterialPdf: (material: StudyMaterial) => Promise<boolean>;
  toggleBookmark: (material: StudyMaterial) => Promise<boolean>;
  isBookmarked: (materialId: string) => boolean;
  deleteDownloadRecord: (downloadId: string) => Promise<void>;
  submitMaterialRequest: (input: MaterialRequestInput) => Promise<{ persistedToCloud: boolean }>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120) || 'item';
}

function mapAuthErrorMessage(error: unknown, fallback: string): string {
  return formatStudentAuthError(error, fallback);
}

function parseProfileSnapshot(uid: string, data: Record<string, unknown>, fallbackUser: User): StudentProfile {
  return {
    uid,
    displayName: String(data.displayName || fallbackUser.displayName || 'JEE Aspirant'),
    email: String(data.email || fallbackUser.email || ''),
    mobileNumber: typeof data.mobileNumber === 'string' ? data.mobileNumber : undefined,
    studentClass:
      data.studentClass === '11th' || data.studentClass === '12th' || data.studentClass === '12th +'
        ? data.studentClass
        : undefined,
    city: typeof data.city === 'string' ? data.city : undefined,
    authProvider:
      data.authProvider === 'google' ||
      data.authProvider === 'password' ||
      data.authProvider === 'google+password'
        ? data.authProvider
        : 'google',
    passwordConfigured: Boolean(data.passwordConfigured),
    profileCompleted: Boolean(data.profileCompleted),
    photoURL: typeof data.photoURL === 'string' ? data.photoURL : fallbackUser.photoURL || undefined,
  };
}

const inFlightProfileSyncs = new Map<string, Promise<StudentProfile>>();

async function performFetchOrCreateBaseProfile(firebaseUser: User): Promise<StudentProfile> {
  const uid = firebaseUser.uid;
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  let existingSnap;
  try {
    existingSnap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  const displayName = (
    firebaseUser.displayName ||
    firebaseUser.email?.split('@')[0] ||
    'JEE Aspirant'
  ).slice(0, 120);
  const email = (firebaseUser.email || '').slice(0, 254);
  const photoURL = firebaseUser.photoURL ? firebaseUser.photoURL.slice(0, 512) : undefined;
  const hasPasswordProvider = firebaseUser.providerData.some((p) => p.providerId === 'password');

  if (!existingSnap.exists()) {
    const payload = buildBlueprintSafeUserFields({
      uid,
      displayName,
      email,
      photoURL,
      authProvider: hasPasswordProvider ? 'password' : 'google',
      passwordConfigured: hasPasswordProvider,
      profileCompleted: false,
    });
    payload.createdAt = serverTimestamp();
    payload.lastLoginAt = serverTimestamp();

    try {
      await setDoc(userRef, payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }
    return {
      uid,
      displayName: String(payload.displayName),
      email: String(payload.email),
      authProvider: hasPasswordProvider ? 'password' : 'google',
      passwordConfigured: hasPasswordProvider,
      profileCompleted: false,
      photoURL: typeof payload.photoURL === 'string' ? payload.photoURL : undefined,
    };
  }

  const existingData = existingSnap.data() as Record<string, unknown>;
  const existingAuthProvider =
    existingData.authProvider === 'google' ||
    existingData.authProvider === 'password' ||
    existingData.authProvider === 'google+password'
      ? existingData.authProvider
      : hasPasswordProvider
        ? 'password'
        : 'google';

  if (needsUserProfileMigration(existingData, uid)) {
    const cleanDoc = buildBlueprintSafeUserFields({
      uid,
      displayName: String(existingData.displayName || displayName),
      email: email || String(existingData.email || ''),
      photoURL:
        photoURL || (typeof existingData.photoURL === 'string' ? existingData.photoURL : undefined),
      mobileNumber: isValidMobileNumber(existingData.mobileNumber)
        ? existingData.mobileNumber
        : undefined,
      studentClass: isValidStudentClass(existingData.studentClass)
        ? existingData.studentClass
        : undefined,
      city: isValidCity(existingData.city) ? existingData.city : undefined,
      authProvider: existingAuthProvider,
      passwordConfigured: Boolean(existingData.passwordConfigured || hasPasswordProvider),
      profileCompleted: Boolean(existingData.profileCompleted),
    });
    cleanDoc.createdAt = isTimestampLike(existingData.createdAt)
      ? existingData.createdAt
      : serverTimestamp();
    cleanDoc.lastLoginAt = serverTimestamp();
    try {
      await setDoc(userRef, cleanDoc);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, userPath);
    }
    return parseProfileSnapshot(uid, cleanDoc, firebaseUser);
  }

  const safeUpdateEmail = (email || String(existingData.email || '')).trim().slice(0, 254);
  const updatePayload: Record<string, unknown> = {
    displayName: String(existingData.displayName || displayName).trim().slice(0, 120) || 'JEE Aspirant',
    email: safeUpdateEmail.length >= 3 ? safeUpdateEmail : `${uid}@jeestudio.local`,
    lastLoginAt: serverTimestamp(),
  };
  if (photoURL) {
    updatePayload.photoURL = photoURL;
  }
  try {
    await updateDoc(userRef, updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
  return parseProfileSnapshot(uid, { ...existingData, ...updatePayload }, firebaseUser);
}

function fetchOrCreateBaseProfile(firebaseUser: User): Promise<StudentProfile> {
  const existingPromise = inFlightProfileSyncs.get(firebaseUser.uid);
  if (existingPromise) return existingPromise;

  const nextPromise = performFetchOrCreateBaseProfile(firebaseUser).finally(() => {
    inFlightProfileSyncs.delete(firebaseUser.uid);
  });
  inFlightProfileSyncs.set(firebaseUser.uid, nextPromise);
  return nextPromise;
}

async function syncStudentProfileToServer(
  firebaseUser: User,
  profile: StudentProfile,
  password?: string,
): Promise<void> {
  try {
    const idToken = await firebaseUser.getIdToken();
    await fetch(apiUrl('/api/students/sync'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({
        displayName: profile.displayName,
        email: profile.email,
        mobileNumber: profile.mobileNumber,
        studentClass: profile.studentClass,
        city: profile.city,
        authProvider: profile.authProvider,
        passwordConfigured: profile.passwordConfigured,
        profileCompleted: profile.profileCompleted,
        password,
      }),
    });
  } catch {
    // Non-blocking sync
  }
}

async function syncStudentDownloadToServer(
  firebaseUser: User,
  payload: {
    downloadId: string;
    materialId: string;
    materialTitle: string;
    materialType: string;
    subject: string;
    examTrack: string;
  },
): Promise<void> {
  try {
    const idToken = await firebaseUser.getIdToken();
    await fetch(apiUrl('/api/students/downloads'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify(payload),
    });
  } catch {
    // Non-blocking sync
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [downloads, setDownloads] = useState<DownloadRecord[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [lockerLoading, setLockerLoading] = useState(false);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
  const [signInModalOpen, setSignInModalOpen] = useState(false);
  const [signInStep, setSignInStep] = useState<SignInModalStep>('auth');
  const [recentRedirectMaterialId, setRecentRedirectMaterialId] = useState<string | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminUsername, setAdminUsername] = useState<string | null>(null);
  const [adminSetupRequired, setAdminSetupRequired] = useState(false);
  const [adminEnvManaged, setAdminEnvManaged] = useState(false);
  const [adminChecked, setAdminChecked] = useState(false);
  const isAdmin = Boolean(adminToken);

  const returnHandlerRef = useRef<
    ((material: StudyMaterial, actionType: PendingAction['type']) => void) | null
  >(null);
  const authRouteHandlerRef = useRef<
    ((step: SignInModalStep, material?: StudyMaterial) => void) | null
  >(null);
  const postSignupDownloadHandlerRef = useRef<
    ((material?: StudyMaterial, actionType?: PendingAction['type']) => void) | null
  >(null);
  const pendingMaterialResolverRef = useRef<
    ((slugOrId: string) => StudyMaterial | undefined) | null
  >(null);

  const setReturnHandler = useCallback(
    (handler: ((material: StudyMaterial, actionType: PendingAction['type']) => void) | null) => {
      returnHandlerRef.current = handler;
    },
    [],
  );

  const setAuthRouteHandler = useCallback(
    (handler: ((step: SignInModalStep, material?: StudyMaterial) => void) | null) => {
      authRouteHandlerRef.current = handler;
    },
    [],
  );

  const setPostSignupDownloadHandler = useCallback(
    (handler: ((material?: StudyMaterial, actionType?: PendingAction['type']) => void) | null) => {
      postSignupDownloadHandlerRef.current = handler;
    },
    [],
  );

  const setPendingMaterialResolver = useCallback(
    (resolver: ((slugOrId: string) => StudyMaterial | undefined) | null) => {
      pendingMaterialResolverRef.current = resolver;
    },
    [],
  );

  const setPendingMaterialFromRoute = useCallback((material: StudyMaterial | undefined) => {
    if (!material) return;
    setPendingAction((prev) => prev || { type: 'download', material });
    try {
      window.sessionStorage.setItem('jeestudio_pending_material_slug', material.slug);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const clearRedirectNotice = useCallback(() => {
    setRecentRedirectMaterialId(null);
  }, []);

  useEffect(() => {
    let active = true;
    fetch(apiUrl('/api/admin/status'))
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { setupRequired?: boolean; envManaged?: boolean } | null) => {
        if (!active || !data) return;
        setAdminSetupRequired(Boolean(data.setupRequired));
        setAdminEnvManaged(Boolean(data.envManaged));
      })
      .catch(() => {
        // Ignore network errors on startup
      })
      .finally(() => {
        if (active) setAdminChecked(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        try {
          const profile = await fetchOrCreateBaseProfile(nextUser);
          setStudentProfile(profile);
          void syncStudentProfileToServer(nextUser, profile);
        } catch (err) {
          console.error(err);
        }
      } else {
        setStudentProfile(null);
        setDownloads([]);
        setBookmarks([]);
      }
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const uid = user?.uid;
    if (!authReady || !uid) {
      setDownloads([]);
      setBookmarks([]);
      setLockerLoading(false);
      return;
    }

    setLockerLoading(true);
    const downloadsPath = `users/${uid}/downloads`;
    const bookmarksPath = `users/${uid}/bookmarks`;

    const downloadsQuery = query(
      collection(db, 'users', uid, 'downloads'),
      where('userId', '==', uid),
      limit(50),
    );

    const bookmarksQuery = query(
      collection(db, 'users', uid, 'bookmarks'),
      where('userId', '==', uid),
      limit(50),
    );

    const unsubDownloads = onSnapshot(
      downloadsQuery,
      (snapshot) => {
        const items: DownloadRecord[] = snapshot.docs
          .map((snap) => {
            const data = snap.data();
            const ts =
              data.downloadedAt instanceof Timestamp ? data.downloadedAt.toMillis() : Date.now();
            return {
              downloadId: String(data.downloadId || snap.id),
              userId: String(data.userId || uid),
              materialId: String(data.materialId || ''),
              materialTitle: String(data.materialTitle || ''),
              materialType: data.materialType,
              subject: data.subject,
              examTrack: data.examTrack,
              downloadedAtMs: ts,
            };
          })
          .sort((a, b) => b.downloadedAtMs - a.downloadedAtMs);
        setDownloads(items);
        setLockerLoading(false);
      },
      (error) => {
        setLockerLoading(false);
        console.error('Firestore Error:', {
          operationType: OperationType.LIST,
          path: downloadsPath,
          error: error.message,
        });
      },
    );

    const unsubBookmarks = onSnapshot(
      bookmarksQuery,
      (snapshot) => {
        const items: BookmarkRecord[] = snapshot.docs
          .map((snap) => {
            const data = snap.data();
            const ts = data.savedAt instanceof Timestamp ? data.savedAt.toMillis() : Date.now();
            return {
              bookmarkId: String(data.bookmarkId || snap.id),
              userId: String(data.userId || uid),
              materialId: String(data.materialId || ''),
              materialTitle: String(data.materialTitle || ''),
              materialType: data.materialType,
              subject: data.subject,
              examTrack: data.examTrack,
              savedAtMs: ts,
            };
          })
          .sort((a, b) => b.savedAtMs - a.savedAtMs);
        setBookmarks(items);
      },
      (error) => {
        console.error('Firestore Error:', {
          operationType: OperationType.LIST,
          path: bookmarksPath,
          error: error.message,
        });
      },
    );

    return () => {
      unsubDownloads();
      unsubBookmarks();
    };
  }, [authReady, user?.uid]);

  const executePdfDownload = useCallback(
    async (material: StudyMaterial, activeUser: User): Promise<boolean> => {
      const { deliverMaterialDownload } = await import('../services/pdfGenerator');
      await deliverMaterialDownload(material);

      const uid = activeUser.uid;
      const downloadId = sanitizeId(`dl-${material.id}-${Date.now()}`);
      const recordPath = `users/${uid}/downloads/${downloadId}`;

      try {
        await fetchOrCreateBaseProfile(activeUser);
        await setDoc(doc(db, 'users', uid, 'downloads', downloadId), {
          downloadId,
          userId: uid,
          materialId: material.id.slice(0, 80),
          materialTitle: material.title.slice(0, 160),
          materialType: material.materialType,
          subject: material.subject,
          examTrack: material.examTrack,
          downloadedAt: serverTimestamp(),
        });

        void syncStudentDownloadToServer(activeUser, {
          downloadId,
          materialId: material.id.slice(0, 80),
          materialTitle: material.title.slice(0, 160),
          materialType: material.materialType,
          subject: material.subject,
          examTrack: material.examTrack,
        });

        trackGa4Event('file_download', {
          file_name: material.filename,
          material_id: material.id,
          material_type: material.materialType,
          subject: material.subject,
          exam_track: material.examTrack,
          authenticated: true,
        });
        return true;
      } catch (error) {
        try {
          handleFirestoreError(error, OperationType.CREATE, recordPath);
        } catch (wrapped) {
          setAuthError(formatStudentAuthError(wrapped, 'Could not save download history.'));
        }
        return true;
      }
    },
    [],
  );

  const executeBookmarkToggle = useCallback(
    async (material: StudyMaterial, activeUser: User): Promise<boolean> => {
      const uid = activeUser.uid;
      const bookmarkId = sanitizeId(`bm-${material.id}`);
      const bookmarkPath = `users/${uid}/bookmarks/${bookmarkId}`;
      const bookmarkRef = doc(db, 'users', uid, 'bookmarks', bookmarkId);

      try {
        const existingSnap = await getDoc(bookmarkRef);
        if (existingSnap.exists()) {
          await deleteDoc(bookmarkRef);
          trackGa4Event('bookmark_material', {
            action: 'remove',
            material_id: material.id,
            subject: material.subject,
          });
          return false;
        }
        await fetchOrCreateBaseProfile(activeUser);
        await setDoc(bookmarkRef, {
          bookmarkId,
          userId: uid,
          materialId: material.id.slice(0, 80),
          materialTitle: material.title.slice(0, 160),
          materialType: material.materialType,
          subject: material.subject,
          examTrack: material.examTrack,
          savedAt: serverTimestamp(),
        });
        trackGa4Event('bookmark_material', {
          action: 'add',
          material_id: material.id,
          subject: material.subject,
        });
        return true;
      } catch (error) {
        try {
          handleFirestoreError(error, OperationType.WRITE, bookmarkPath);
        } catch (wrapped) {
          setAuthError(formatStudentAuthError(wrapped, 'Could not update bookmark right now.'));
        }
        return false;
      }
    },
    [],
  );

  const finalizeAuthRedirect = useCallback(
    async (activeUser: User, actionToRun: PendingAction | null) => {
      setSignInModalOpen(false);
      setSignInStep('auth');
      setPendingAction(null);

      let targetMaterial = actionToRun?.material;
      if (!targetMaterial) {
        try {
          const savedSlug = window.sessionStorage.getItem('jeestudio_pending_material_slug');
          if (savedSlug) {
            targetMaterial = pendingMaterialResolverRef.current?.(savedSlug);
            if (!targetMaterial) {
              const { JEE_MATERIALS } = await import('../data/jeeMaterialsData');
              targetMaterial = JEE_MATERIALS.find(
                (m) => m.slug === savedSlug || m.id === savedSlug,
              );
            }
          }
        } catch {
          // Ignore lookup error
        }
      }

      try {
        window.sessionStorage.removeItem('jeestudio_pending_material_slug');
      } catch {
        // Ignore storage errors
      }

      if (targetMaterial) {
        setRecentRedirectMaterialId(targetMaterial.id);
        const actionType = actionToRun?.type || 'download';
        if (actionType === 'download') {
          await executePdfDownload(targetMaterial, activeUser);
        } else if (actionType === 'bookmark') {
          await executeBookmarkToggle(targetMaterial, activeUser);
        }

        if (postSignupDownloadHandlerRef.current) {
          postSignupDownloadHandlerRef.current(targetMaterial, actionType);
        } else {
          returnHandlerRef.current?.(targetMaterial, actionType);
        }
      } else if (postSignupDownloadHandlerRef.current) {
        postSignupDownloadHandlerRef.current(undefined, undefined);
      }
    },
    [executeBookmarkToggle, executePdfDownload],
  );

  const openSignInModal = useCallback(
    (action?: PendingAction) => {
      setAuthError(null);
      setPendingAction(action || null);
      if (action?.material) {
        try {
          window.sessionStorage.setItem('jeestudio_pending_material_slug', action.material.slug);
        } catch {
          // Ignore storage errors
        }
      }

      const needsStep2 = Boolean(
        auth.currentUser &&
          (!studentProfile?.profileCompleted || !studentProfile?.mobileNumber),
      );
      const nextStep: SignInModalStep = needsStep2 ? 'complete-google-profile' : 'auth';
      setSignInStep(nextStep);

      if (authRouteHandlerRef.current) {
        authRouteHandlerRef.current(nextStep, action?.material);
      } else {
        setSignInModalOpen(true);
      }
    },
    [studentProfile?.mobileNumber, studentProfile?.profileCompleted],
  );

  const closeSignInModal = useCallback(() => {
    setSignInModalOpen(false);
    setSignInStep('auth');
    setPendingAction(null);
    setAuthError(null);
  }, []);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const profile = await fetchOrCreateBaseProfile(result.user);
      setStudentProfile(profile);
      trackGa4Event('login', { method: 'google', role: 'student' });

      const needsOnboarding = !profile.profileCompleted || !profile.mobileNumber;

      if (needsOnboarding) {
        setSignInStep('complete-google-profile');
        if (authRouteHandlerRef.current) {
          authRouteHandlerRef.current('complete-google-profile', pendingAction?.material);
        }
        return;
      }

      await finalizeAuthRedirect(result.user, pendingAction);
    } catch (error) {
      setAuthError(mapAuthErrorMessage(error, 'Unable to complete Google Sign-In.'));
    } finally {
      setAuthBusy(false);
    }
  }, [finalizeAuthRedirect, pendingAction]);

  const completeGoogleOnboarding = useCallback(
    async (input: GoogleCompletionInput) => {
      const currentUser = auth.currentUser;
      if (!currentUser || !currentUser.email) {
        setAuthError('Session expired. Please continue with Google again.');
        setSignInStep('auth');
        return;
      }

      const cleanMobile = input.mobileNumber.trim();
      if (!isValidMobileNumber(cleanMobile)) {
        setAuthError('Please enter a valid 10-digit mobile number.');
        return;
      }

      setAuthBusy(true);
      setAuthError(null);
      try {
        const hasExistingPasswordProvider = currentUser.providerData.some(
          (p) => p.providerId === 'password',
        );
        const uid = currentUser.uid;
        const userRef = doc(db, 'users', uid);
        const existingSnap = await getDoc(userRef);
        const baseDisplayName = (
          currentUser.displayName ||
          currentUser.email.split('@')[0] ||
          'JEE Aspirant'
        ).slice(0, 120);
        const basePhoto = currentUser.photoURL ? currentUser.photoURL.slice(0, 512) : undefined;

        const existingData = existingSnap.exists()
          ? (existingSnap.data() as Record<string, unknown>)
          : undefined;
        const hasPassword = Boolean(
          hasExistingPasswordProvider || existingData?.passwordConfigured,
        );
        const authProviderValue: StudentProfile['authProvider'] = hasPassword
          ? 'google+password'
          : 'google';

        if (!existingSnap.exists()) {
          const createPayload = buildBlueprintSafeUserFields({
            uid,
            displayName: baseDisplayName,
            email: currentUser.email,
            photoURL: basePhoto,
            mobileNumber: cleanMobile,
            studentClass: input.studentClass,
            city: input.city,
            authProvider: authProviderValue,
            passwordConfigured: hasPassword,
            profileCompleted: true,
          });
          createPayload.createdAt = serverTimestamp();
          createPayload.lastLoginAt = serverTimestamp();

          try {
            await setDoc(userRef, createPayload);
          } catch (err) {
            handleFirestoreError(err, OperationType.CREATE, `users/${uid}`);
          }
        } else if (existingData) {
          if (needsUserProfileMigration(existingData, uid)) {
            const cleanFullDoc = buildBlueprintSafeUserFields({
              uid,
              displayName: String(existingData.displayName || baseDisplayName),
              email: currentUser.email || String(existingData.email || ''),
              photoURL:
                basePhoto ||
                (typeof existingData.photoURL === 'string' ? existingData.photoURL : undefined),
              mobileNumber: cleanMobile,
              studentClass:
                input.studentClass ||
                (isValidStudentClass(existingData.studentClass)
                  ? existingData.studentClass
                  : undefined),
              city: isValidCity(input.city)
                ? input.city
                : isValidCity(existingData.city)
                  ? existingData.city
                  : undefined,
              authProvider: authProviderValue,
              passwordConfigured: hasPassword,
              profileCompleted: true,
            });
            cleanFullDoc.createdAt = isTimestampLike(existingData.createdAt)
              ? existingData.createdAt
              : serverTimestamp();
            cleanFullDoc.lastLoginAt = serverTimestamp();
            try {
              await setDoc(userRef, cleanFullDoc);
            } catch (err) {
              handleFirestoreError(err, OperationType.WRITE, `users/${uid}`);
            }
          } else {
            const updatePayload: Record<string, unknown> = {
              mobileNumber: cleanMobile,
              authProvider: authProviderValue,
              passwordConfigured: hasPassword,
              profileCompleted: true,
              lastLoginAt: serverTimestamp(),
            };
            if (input.studentClass) updatePayload.studentClass = input.studentClass;
            if (isValidCity(input.city)) {
              updatePayload.city = input.city.trim().slice(0, 80);
            }
            try {
              await updateDoc(userRef, updatePayload);
            } catch (err) {
              handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
            }
          }
        }

        const syncedProfile: StudentProfile = {
          uid,
          displayName: baseDisplayName,
          email: currentUser.email || '',
          mobileNumber: cleanMobile,
          studentClass: input.studentClass,
          city: isValidCity(input.city) ? input.city.trim() : undefined,
          authProvider: authProviderValue,
          passwordConfigured: hasPassword,
          profileCompleted: true,
          photoURL: basePhoto,
        };
        setStudentProfile((prev) => ({
          ...syncedProfile,
          displayName: prev?.displayName || syncedProfile.displayName,
          studentClass: input.studentClass || prev?.studentClass,
          city: (isValidCity(input.city) ? input.city.trim() : undefined) || prev?.city,
        }));
        void syncStudentProfileToServer(currentUser, syncedProfile);

        trackGa4Event('sign_up', {
          method: authProviderValue,
          student_class: input.studentClass || 'unspecified',
        });

        await finalizeAuthRedirect(currentUser, pendingAction);
      } catch (error) {
        setAuthError(
          mapAuthErrorMessage(error, 'Could not complete your student profile setup.'),
        );
      } finally {
        setAuthBusy(false);
      }
    },
    [finalizeAuthRedirect, pendingAction],
  );

  const signUpWithEmail = useCallback(
    async (input: EmailSignUpInput) => {
      const cleanName = input.name.trim();
      const cleanEmail = input.email.trim();
      const cleanMobile = input.mobileNumber.trim();
      const cleanCity = input.city.trim();

      if (cleanName.length < 2) {
        setAuthError('Please enter your full name.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        setAuthError('Please enter a valid email address.');
        return;
      }
      if (!/^[+0-9\s\-]{7,20}$/.test(cleanMobile)) {
        setAuthError('Please enter a valid mobile number (7–15 digits).');
        return;
      }
      if (cleanCity.length < 2) {
        setAuthError('Please enter your city.');
        return;
      }
      if (input.password.length < 6) {
        setAuthError('Please create a password with at least 6 characters.');
        return;
      }

      setAuthBusy(true);
      setAuthError(null);
      try {
        const cred = await createUserWithEmailAndPassword(auth, cleanEmail, input.password);
        await updateProfile(cred.user, { displayName: cleanName.slice(0, 120) });

        const uid = cred.user.uid;
        const userRef = doc(db, 'users', uid);
        const profilePayload = {
          uid,
          displayName: cleanName.slice(0, 120),
          email: cleanEmail.slice(0, 254),
          mobileNumber: cleanMobile,
          studentClass: input.studentClass,
          city: cleanCity.slice(0, 80),
          authProvider: 'password' as const,
          passwordConfigured: true,
          profileCompleted: true,
          createdAt: serverTimestamp(),
          lastLoginAt: serverTimestamp(),
        };

        try {
          await setDoc(userRef, profilePayload);
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `users/${uid}`);
        }

        const createdProfile: StudentProfile = {
          uid,
          displayName: profilePayload.displayName,
          email: profilePayload.email,
          mobileNumber: profilePayload.mobileNumber,
          studentClass: profilePayload.studentClass,
          city: profilePayload.city,
          authProvider: 'password',
          passwordConfigured: true,
          profileCompleted: true,
        };
        setStudentProfile(createdProfile);
        void syncStudentProfileToServer(cred.user, createdProfile);

        trackGa4Event('sign_up', {
          method: 'email_form',
          student_class: input.studentClass,
          city: cleanCity,
        });

        await finalizeAuthRedirect(cred.user, pendingAction);
      } catch (error) {
        setAuthError(mapAuthErrorMessage(error, 'Unable to create your student account.'));
      } finally {
        setAuthBusy(false);
      }
    },
    [finalizeAuthRedirect, pendingAction],
  );

  const signInWithEmail = useCallback(
    async (email: string, password: string) => {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setAuthError('Please enter a valid email address.');
        return;
      }
      if (password.length < 6) {
        setAuthError('Please enter your password (at least 6 characters).');
        return;
      }

      setAuthBusy(true);
      setAuthError(null);
      try {
        const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
        const profile = await fetchOrCreateBaseProfile(cred.user);
        setStudentProfile(profile);
        trackGa4Event('login', { method: 'email', role: 'student' });

        if (!profile.profileCompleted || !profile.mobileNumber) {
          setSignInStep('complete-google-profile');
          return;
        }

        await finalizeAuthRedirect(cred.user, pendingAction);
      } catch (error) {
        setAuthError(mapAuthErrorMessage(error, 'Unable to sign in with email and password.'));
      } finally {
        setAuthBusy(false);
      }
    },
    [finalizeAuthRedirect, pendingAction],
  );

  const signInAsAdminWithEmail = useCallback(async (email: string, password: string) => {
    const validationError = validateAdminLoginInput(email, password);
    if (validationError) {
      setAuthError(validationError);
      return;
    }

    const normalizedEmail = normalizeAdminEmail(email);
    setAuthBusy(true);
    setAuthError(null);
    try {
      const resp = await fetch(apiUrl('/api/admin/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: normalizedEmail, password }),
      });
      const data = (await resp.json().catch(() => ({}))) as {
        token?: string;
        username?: string;
        envManaged?: boolean;
        code?: string;
        error?: string;
      };

      if (!resp.ok || !data.token) {
        if (data.code === 'SETUP_REQUIRED') {
          setAdminSetupRequired(true);
        }
        setAuthError(data.error || 'Invalid admin username or password.');
        return;
      }

      setAdminToken(data.token);
      setAdminUsername(data.username || normalizedEmail);
      setAdminEnvManaged(Boolean(data.envManaged));
      setAdminSetupRequired(false);
      trackGa4Event('login', { method: 'admin_server', role: 'admin' });
    } catch {
      setAuthError('Unable to reach the admin authentication service. Please try again.');
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const claimAdminPassword = useCallback(async (email: string, password: string) => {
    const validationError = validateAdminLoginInput(email, password);
    if (validationError) {
      setAuthError(validationError);
      return;
    }

    const normalizedEmail = normalizeAdminEmail(email);
    setAuthBusy(true);
    setAuthError(null);
    try {
      const resp = await fetch(apiUrl('/api/admin/claim'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: normalizedEmail, password }),
      });
      const data = (await resp.json().catch(() => ({}))) as {
        token?: string;
        username?: string;
        envManaged?: boolean;
        error?: string;
      };
      if (!resp.ok || !data.token) {
        setAuthError(data.error || 'Unable to save admin password.');
        return;
      }
      setAdminToken(data.token);
      setAdminUsername(data.username || normalizedEmail);
      setAdminEnvManaged(Boolean(data.envManaged));
      setAdminSetupRequired(false);
      trackGa4Event('login', { method: 'admin_claim', role: 'admin' });
    } catch {
      setAuthError('Unable to complete admin setup. Please try again.');
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const sendStudentPasswordReset = useCallback(async (email: string) => {
    if (!email) throw new Error('Student email missing.');
    await sendPasswordResetEmail(auth, email);
  }, []);

  const configureAdminPassword = useCallback(
    async (newPassword: string) => {
      if (!adminToken) {
        throw new Error('Please sign in to the Admin Panel first.');
      }
      if (newPassword.length < 6) {
        throw new Error('Password must be at least 6 characters long.');
      }
      const resp = await fetch(apiUrl('/api/admin/change-password'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ newPassword }),
      });
      const data = (await resp.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!resp.ok) {
        throw new Error(data.error || 'Unable to update admin password.');
      }
    },
    [adminToken],
  );

  const fetchAdminUsersWithDownloads = useCallback(async (): Promise<AdminUserWithDownloads[]> => {
    if (!adminToken) throw new Error('Admin sign-in required.');

    const resp = await fetch(apiUrl('/api/admin/users'), {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    const data = (await resp.json().catch(() => ({}))) as {
      users?: AdminUserWithDownloads[];
      error?: string;
    };
    if (!resp.ok) {
      throw new Error(data.error || 'Unable to load student records.');
    }
    return data.users || [];
  }, [adminToken]);

  const signOutUser = useCallback(async () => {
    setAuthBusy(true);
    try {
      setAdminToken(null);
      setAdminUsername(null);
      if (auth.currentUser) {
        await signOut(auth);
      }
      setStudentProfile(null);
      setSignInStep('auth');
      setAuthError(null);
      trackGa4Event('logout', { method: 'session' });
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const ensureCompleteAuthForMaterial = useCallback(
    (material: StudyMaterial, type: 'download' | 'bookmark'): boolean => {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        openSignInModal({ type, material });
        return false;
      }
      if (!isStudentAccountComplete(true, studentProfile)) {
        setPendingAction({ type, material });
        try {
          window.sessionStorage.setItem('jeestudio_pending_material_slug', material.slug);
        } catch {
          // Ignore storage errors
        }
        setSignInStep('complete-google-profile');
        setAuthError(null);
        if (authRouteHandlerRef.current) {
          authRouteHandlerRef.current('complete-google-profile', material);
        } else {
          setSignInModalOpen(true);
        }
        return false;
      }
      return true;
    },
    [openSignInModal, studentProfile],
  );

  const downloadMaterialPdf = useCallback(
    async (material: StudyMaterial): Promise<boolean> => {
      if (!ensureCompleteAuthForMaterial(material, 'download')) {
        trackGa4Event('gated_download_prompt', {
          material_id: material.id,
          material_type: material.materialType,
          subject: material.subject,
        });
        return false;
      }
      return executePdfDownload(material, auth.currentUser!);
    },
    [ensureCompleteAuthForMaterial, executePdfDownload],
  );

  const toggleBookmark = useCallback(
    async (material: StudyMaterial): Promise<boolean> => {
      if (!ensureCompleteAuthForMaterial(material, 'bookmark')) {
        return false;
      }
      return executeBookmarkToggle(material, auth.currentUser!);
    },
    [ensureCompleteAuthForMaterial, executeBookmarkToggle],
  );

  const isBookmarked = useCallback(
    (materialId: string) => bookmarks.some((b) => b.materialId === materialId),
    [bookmarks],
  );

  const deleteDownloadRecord = useCallback(async (downloadId: string) => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;
    const path = `users/${uid}/downloads/${downloadId}`;
    try {
      await deleteDoc(doc(db, 'users', uid, 'downloads', downloadId));
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch (wrapped) {
        setAuthError(formatStudentAuthError(wrapped, 'Could not delete download entry.'));
      }
    }
  }, []);

  const submitMaterialRequest = useCallback(
    async (input: MaterialRequestInput): Promise<{ persistedToCloud: boolean }> => {
      const activeUser = auth.currentUser;
      trackGa4Event('request_material', {
        subject: input.subject,
        exam_track: input.examTrack,
        authenticated: Boolean(activeUser),
      });

      if (!activeUser) {
        try {
          const existing = JSON.parse(
            window.localStorage.getItem('jeestudio_material_requests') || '[]',
          ) as unknown[];
          existing.unshift({ ...input, submittedAt: new Date().toISOString() });
          window.localStorage.setItem(
            'jeestudio_material_requests',
            JSON.stringify(existing.slice(0, 10)),
          );
        } catch {
          // Ignore storage quota errors
        }
        return { persistedToCloud: false };
      }

      const requestId = sanitizeId(
        `req-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      );
      const requestPath = `material_requests/${requestId}`;
      try {
        await setDoc(doc(db, 'material_requests', requestId), {
          requestId,
          userId: activeUser.uid,
          studentName: input.studentName.trim().slice(0, 100),
          email: input.email.trim().slice(0, 254),
          materialTitle: input.materialTitle.trim().slice(0, 160),
          subject: input.subject,
          examTrack: input.examTrack,
          notes: input.notes.trim().slice(0, 1500),
          createdAt: serverTimestamp(),
        });
        return { persistedToCloud: true };
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, requestPath);
      }
    },
    [],
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        studentProfile,
        authReady,
        authBusy,
        authError,
        isAdmin,
        adminChecked,
        adminToken,
        adminUsername,
        adminSetupRequired,
        adminEnvManaged,
        downloads,
        bookmarks,
        lockerLoading,
        pendingAction,
        signInModalOpen,
        signInStep,
        recentRedirectMaterialId,
        clearRedirectNotice,
        setReturnHandler,
        setAuthRouteHandler,
        setPostSignupDownloadHandler,
        setPendingMaterialResolver,
        openSignInModal,
        closeSignInModal,
        clearAuthError,
        setPendingMaterialFromRoute,
        signInWithGoogle,
        signUpWithEmail,
        signInWithEmail,
        signInAsAdminWithEmail,
        claimAdminPassword,
        configureAdminPassword,
        sendStudentPasswordReset,
        fetchAdminUsersWithDownloads,
        completeGoogleOnboarding,
        signOutUser,
        downloadMaterialPdf,
        toggleBookmark,
        isBookmarked,
        deleteDownloadRecord,
        submitMaterialRequest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
