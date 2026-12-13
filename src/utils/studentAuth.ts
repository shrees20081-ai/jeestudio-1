import type { StudentClass, StudentProfile } from '../types.ts';

export const ALLOWED_USER_PROFILE_KEYS = new Set<string>([
  'uid',
  'displayName',
  'email',
  'photoURL',
  'mobileNumber',
  'studentClass',
  'city',
  'authProvider',
  'passwordConfigured',
  'profileCompleted',
  'createdAt',
  'lastLoginAt',
]);

export function formatStudentAuthError(error: unknown, fallback: string): string {
  const raw = error instanceof Error ? error.message : String(error || fallback);
  const trimmed = raw.trim();

  if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
    try {
      const parsed = JSON.parse(trimmed) as { error?: unknown; operationType?: unknown };
      if (typeof parsed.error === 'string' && parsed.error.trim().length > 0) {
        const inner = parsed.error.trim();
        if (inner.toLowerCase().includes('missing or insufficient permissions')) {
          return 'Unable to sync your student profile permissions right now. Please sign out and sign in once more, or retry saving.';
        }
        return inner;
      }
    } catch {
      // Fall through to standard message checks
    }
  }

  if (raw.includes('popup-closed-by-user')) {
    return 'Sign-in window was closed before completing.';
  }
  if (raw.includes('auth/popup-blocked')) {
    return 'Pop-up was blocked by your browser. Please allow pop-ups and try again.';
  }
  if (raw.includes('auth/network-request-failed')) {
    return 'Network error contacting Google Sign-In. Please check your connection or use the manual sign-up form below.';
  }
  if (raw.includes('auth/operation-not-allowed') || raw.includes('PASSWORD_LOGIN_DISABLED')) {
    return 'Direct email/password sign-in is not enabled on Firebase. Please click "Continue with Google" or use the manual student sign-up form below.';
  }
  if (raw.includes('auth/email-already-in-use')) {
    return 'An account with this email already exists. Switch to Existing Student Log In or Continue with Google.';
  }
  if (
    raw.includes('auth/invalid-credential') ||
    raw.includes('auth/wrong-password') ||
    raw.includes('auth/user-not-found')
  ) {
    return 'Invalid email or password. Please double-check and try again.';
  }
  if (raw.includes('auth/weak-password')) {
    return 'Please choose a stronger password with at least 6 characters.';
  }
  if (raw.includes('auth/invalid-email')) {
    return 'Please enter a valid email address.';
  }
  if (raw.toLowerCase().includes('missing or insufficient permissions')) {
    return 'Unable to save student profile permissions right now. Please retry or sign in again.';
  }
  return raw || fallback;
}

export function isStudentAccountComplete(
  hasAuthUser: boolean,
  profile: StudentProfile | null | undefined,
): boolean {
  return Boolean(
    hasAuthUser &&
      profile?.profileCompleted &&
      profile?.mobileNumber,
  );
}

export function isValidStudentClass(value: unknown): value is StudentClass {
  return value === '11th' || value === '12th' || value === '12th +';
}

export function isValidMobileNumber(value: unknown): value is string {
  return typeof value === 'string' && /^[+0-9\s-]{7,20}$/.test(value.trim());
}

export function isValidCity(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  return trimmed.length >= 2 && trimmed.length <= 80;
}

export function isTimestampLike(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as { toMillis?: unknown; seconds?: unknown };
  return typeof candidate.toMillis === 'function' || typeof candidate.seconds === 'number';
}

export function needsUserProfileMigration(
  existingData: Record<string, unknown>,
  expectedUid: string,
): boolean {
  if (existingData.uid !== expectedUid) return true;
  if (
    typeof existingData.displayName !== 'string' ||
    existingData.displayName.trim().length < 1 ||
    existingData.displayName.length > 120
  ) {
    return true;
  }
  if (
    typeof existingData.email !== 'string' ||
    existingData.email.trim().length < 3 ||
    existingData.email.length > 254
  ) {
    return true;
  }
  if (!isTimestampLike(existingData.createdAt)) {
    return true;
  }

  for (const key of Object.keys(existingData)) {
    if (!ALLOWED_USER_PROFILE_KEYS.has(key)) {
      return true;
    }
    if (existingData[key] === null || existingData[key] === undefined) {
      return true;
    }
  }

  if (
    'photoURL' in existingData &&
    (typeof existingData.photoURL !== 'string' || existingData.photoURL.length > 512)
  ) {
    return true;
  }
  if (
    'mobileNumber' in existingData &&
    (typeof existingData.mobileNumber !== 'string' ||
      existingData.mobileNumber.length < 7 ||
      existingData.mobileNumber.length > 20 ||
      !isValidMobileNumber(existingData.mobileNumber))
  ) {
    return true;
  }
  if ('studentClass' in existingData && !isValidStudentClass(existingData.studentClass)) {
    return true;
  }
  if (
    'city' in existingData &&
    (typeof existingData.city !== 'string' ||
      existingData.city.length < 2 ||
      existingData.city.length > 80 ||
      !isValidCity(existingData.city))
  ) {
    return true;
  }
  if (
    'authProvider' in existingData &&
    existingData.authProvider !== 'google' &&
    existingData.authProvider !== 'password' &&
    existingData.authProvider !== 'google+password'
  ) {
    return true;
  }
  if ('passwordConfigured' in existingData && typeof existingData.passwordConfigured !== 'boolean') {
    return true;
  }
  if ('profileCompleted' in existingData && typeof existingData.profileCompleted !== 'boolean') {
    return true;
  }

  return false;
}

export interface SanitizedUserDocInput {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  mobileNumber?: string;
  studentClass?: StudentClass;
  city?: string;
  authProvider: 'google' | 'password' | 'google+password';
  passwordConfigured: boolean;
  profileCompleted: boolean;
}

export function buildBlueprintSafeUserFields(input: SanitizedUserDocInput): Record<string, unknown> {
  const safeDisplayName = input.displayName.trim().slice(0, 120) || 'JEE Aspirant';
  const safeEmail = input.email.trim().slice(0, 254) || `${input.uid}@jeestudio.local`;

  const out: Record<string, unknown> = {
    uid: input.uid,
    displayName: safeDisplayName,
    email: safeEmail,
    authProvider: input.authProvider,
    passwordConfigured: Boolean(input.passwordConfigured),
    profileCompleted: Boolean(input.profileCompleted),
  };

  if (typeof input.photoURL === 'string' && input.photoURL.trim().length > 0) {
    out.photoURL = input.photoURL.trim().slice(0, 512);
  }
  if (isValidMobileNumber(input.mobileNumber)) {
    out.mobileNumber = input.mobileNumber.trim().slice(0, 20);
  }
  if (isValidStudentClass(input.studentClass)) {
    out.studentClass = input.studentClass;
  }
  if (isValidCity(input.city)) {
    out.city = input.city.trim().slice(0, 80);
  }

  return out;
}
