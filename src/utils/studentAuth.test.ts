import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBlueprintSafeUserFields,
  formatStudentAuthError,
  isStudentAccountComplete,
  needsUserProfileMigration,
} from './studentAuth.ts';

test('formatStudentAuthError unwraps raw Firestore JSON into clean user message', () => {
  const jsonErr = new Error(
    JSON.stringify({
      error: 'Missing or insufficient permissions.',
      operationType: 'write',
      path: 'users/jfOeomOeUiMRdEjXYJXQq9hLZUzl',
      authInfo: {
        userId: 'jfOeomOeUiMRdEjXYJXQq9hLZUzl',
        email: 'webpro.devolopers@gmail.com',
      },
    }),
  );

  const formatted = formatStudentAuthError(jsonErr, 'Fallback');
  assert.ok(!formatted.includes('authInfo'));
  assert.ok(!formatted.includes('jfOeomOeUiMRdEjXYJXQq9hLZUzl'));
  assert.match(formatted, /sync your student profile permissions/i);
});

test('formatStudentAuthError explains disabled Email/Password with Google CTA', () => {
  const err = new Error('Firebase: Error (auth/operation-not-allowed).');
  const formatted = formatStudentAuthError(err, 'Fallback');
  assert.match(formatted, /Continue with Google/i);
  assert.ok(!formatted.includes('Firebase Console'));
});

test('needsUserProfileMigration detects missing createdAt, null values, or extra legacy keys', () => {
  const validDoc = {
    uid: 'user-1',
    displayName: 'Aarav',
    email: 'aarav@example.com',
    createdAt: { seconds: 1700000000, toMillis: () => 1700000000000 },
    lastLoginAt: { seconds: 1700000000, toMillis: () => 1700000000000 },
    profileCompleted: true,
  };
  assert.equal(needsUserProfileMigration(validDoc, 'user-1'), false);

  assert.equal(needsUserProfileMigration({ ...validDoc, role: 'student' }, 'user-1'), true);
  assert.equal(needsUserProfileMigration({ ...validDoc, photoURL: null }, 'user-1'), true);
  assert.equal(needsUserProfileMigration({ ...validDoc, city: '' }, 'user-1'), true);

  const withoutCreatedAt: Record<string, unknown> = { ...validDoc };
  delete withoutCreatedAt.createdAt;
  assert.equal(needsUserProfileMigration(withoutCreatedAt, 'user-1'), true);
});

test('buildBlueprintSafeUserFields strips invalid optional values and truncates within schema bounds', () => {
  const safe = buildBlueprintSafeUserFields({
    uid: 'abc123',
    displayName: '   ',
    email: 'student@example.com',
    photoURL: 'https://example.com/' + 'a'.repeat(600),
    mobileNumber: '',
    city: 'A',
    authProvider: 'google',
    passwordConfigured: false,
    profileCompleted: false,
  });

  assert.equal(safe.displayName, 'JEE Aspirant');
  assert.equal((safe.photoURL as string).length, 512);
  assert.equal('mobileNumber' in safe, false);
  assert.equal('city' in safe, false);
  assert.equal('studentClass' in safe, false);
});

test('isStudentAccountComplete requires user, mobileNumber, and profileCompleted without requiring password for Google accounts', () => {
  assert.equal(isStudentAccountComplete(false, null), false);
  assert.equal(
    isStudentAccountComplete(true, {
      uid: 'u1',
      displayName: 'A',
      email: 'a@b.com',
      authProvider: 'google',
      passwordConfigured: false,
      profileCompleted: true,
      mobileNumber: '+91 9876543210',
    }),
    true,
  );
  assert.equal(
    isStudentAccountComplete(true, {
      uid: 'u1',
      displayName: 'A',
      email: 'a@b.com',
      authProvider: 'google',
      passwordConfigured: false,
      profileCompleted: false,
      mobileNumber: '+91 9876543210',
    }),
    false,
  );
  assert.equal(
    isStudentAccountComplete(true, {
      uid: 'u1',
      displayName: 'A',
      email: 'a@b.com',
      authProvider: 'google',
      passwordConfigured: false,
      profileCompleted: true,
    }),
    false,
  );
});
