import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  FileCheck2,
  Lock,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { StudentClass, StudyMaterial } from '../types';
import { isStudentAccountComplete } from '../utils/studentAuth';

interface StudentSignUpPageProps {
  targetMaterial?: StudyMaterial;
  onNavigateHome: (sectionId?: string) => void;
}

const CLASS_OPTIONS: StudentClass[] = ['11th', '12th', '12th +'];

export function StudentSignUpPage({
  targetMaterial,
  onNavigateHome,
}: StudentSignUpPageProps) {
  const {
    user,
    studentProfile,
    signInStep,
    signInWithGoogle,
    signUpWithEmail,
    signInWithEmail,
    completeGoogleOnboarding,
    signOutUser,
    clearAuthError,
    authBusy,
    authError,
    pendingAction,
  } = useAuth();

  const resolvedMaterial = targetMaterial || pendingAction?.material;
  const isStep2 =
    signInStep === 'complete-google-profile' ||
    Boolean(user && !isStudentAccountComplete(true, studentProfile));

  const [authTab, setAuthTab] = useState<'signup' | 'login'>('signup');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  // Email Sign-Up fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [studentClass, setStudentClass] = useState<StudentClass>('12th');
  const [city, setCity] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Post-Google Mobile & Class fields (Step 2)
  const [googlePhone, setGooglePhone] = useState('');
  const [googleClass, setGoogleClass] = useState<StudentClass>('12th');
  const [googleCity, setGoogleCity] = useState('');

  useEffect(() => {
    setShowPassword(false);
    setLocalError(null);
    if (studentProfile?.mobileNumber) setGooglePhone(studentProfile.mobileNumber);
    if (studentProfile?.studentClass) setGoogleClass(studentProfile.studentClass);
    if (studentProfile?.city) setGoogleCity(studentProfile.city);
  }, [studentProfile, isStep2]);

  const activeError = localError || authError;

  const handleEmailSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (password !== confirmPassword) {
      setLocalError('Password and Confirm Password do not match.');
      return;
    }
    await signUpWithEmail({
      name,
      email,
      mobileNumber,
      studentClass,
      city,
      password,
    });
  };

  const handleEmailLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    await signInWithEmail(loginEmail, loginPassword);
  };

  const handleGoogleCompletionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    await completeGoogleOnboarding({
      mobileNumber: googlePhone,
      studentClass: googleClass,
      city: googleCity,
    });
  };

  return (
    <section
      aria-labelledby="signup-page-heading"
      className="min-h-[calc(100vh-8rem)] bg-gradient-to-b from-[#FFF7ED] via-[#FFFBF7] to-[#FFFBF7] dark:from-[#1A130F] dark:via-[#120F0D] dark:to-[#120F0D] py-6 sm:py-10 px-4 sm:px-6 lg:px-10 transition-colors"
    >
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Top bar back link */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigateHome('library')}
            className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] hover:text-[#EA580C] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Study Library
          </button>

          <span className="text-xs font-medium text-[#57534E] dark:text-[#B8ACA3]">
            Free JEE Student Access
          </span>
        </div>

        {/* Visual 3-Step Progress Indicator */}
        <div
          aria-label="Sign up progress"
          className="bg-white dark:bg-[#1C1714] border border-[#FED7AA] dark:border-[#352C26] rounded-2xl p-4 sm:p-5 shadow-xs"
        >
          <ol className="grid grid-cols-3 gap-2 sm:gap-4 items-center text-xs">
            <li className="flex items-center gap-2.5">
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                  isStep2
                    ? 'bg-[#FFF7ED] dark:bg-[#2A201B] border border-[#EA580C] text-[#EA580C] dark:text-[#FB923C]'
                    : 'bg-[#EA580C] text-white'
                }`}
              >
                {isStep2 ? '✓' : '1'}
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-[#1C1917] dark:text-[#F5F0EB] truncate">Account</p>
                <p className="text-[11px] text-[#57534E] dark:text-[#B8ACA3] hidden sm:block truncate">
                  Google or Email
                </p>
              </div>
            </li>

            <li className="flex items-center gap-2.5">
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                  isStep2
                    ? 'bg-[#EA580C] text-white'
                    : 'bg-[#FFF7ED] dark:bg-[#241E1A] border border-[#FED7AA] dark:border-[#352C26] text-[#57534E] dark:text-[#B8ACA3]'
                }`}
              >
                2
              </span>
              <div className="min-w-0">
                <p
                  className={`font-semibold truncate ${
                    isStep2
                      ? 'text-[#C2410C] dark:text-[#FB923C]'
                      : 'text-[#57534E] dark:text-[#B8ACA3]'
                  }`}
                >
                  Student Details
                </p>
                <p className="text-[11px] text-[#57534E] dark:text-[#B8ACA3] hidden sm:block truncate">
                  Mobile &amp; Class Info
                </p>
              </div>
            </li>

            <li className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#FFF7ED] dark:bg-[#241E1A] border border-[#FED7AA] dark:border-[#352C26] text-[#57534E] dark:text-[#B8ACA3] flex items-center justify-center font-mono text-xs font-bold shrink-0">
                3
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-[#57534E] dark:text-[#B8ACA3] truncate">Download Page</p>
                <p className="text-[11px] text-[#57534E] dark:text-[#B8ACA3] hidden sm:block truncate">
                  Instant Verified PDF
                </p>
              </div>
            </li>
          </ol>
        </div>

        {/* Two-column mobile-first responsive layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left / Top Column: Chosen Material Card */}
          <div className="lg:col-span-5 space-y-4">
            {resolvedMaterial ? (
              <div className="bg-white dark:bg-[#1C1714] border border-[#FED7AA] dark:border-[#352C26] rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C]">
                  <BookOpen className="w-4 h-4 text-[#EA580C] dark:text-[#FB923C]" aria-hidden="true" />
                  Selected Material Ready to Unlock
                </div>

                <div>
                  <p className="text-xs text-[#57534E] dark:text-[#B8ACA3]">
                    {resolvedMaterial.subject} · {resolvedMaterial.materialType} ·{' '}
                    {resolvedMaterial.examTrack === 'Both'
                      ? 'JEE Main & Adv'
                      : resolvedMaterial.examTrack}
                  </p>
                  <h2 className="mt-1.5 font-display text-lg font-bold text-[#1C1917] dark:text-[#F5F0EB] leading-snug">
                    {resolvedMaterial.title}
                  </h2>
                </div>

                <p className="text-xs text-[#57534E] dark:text-[#B8ACA3] leading-relaxed">
                  {resolvedMaterial.summary}
                </p>

                <div className="pt-3 border-t border-[#FED7AA]/70 dark:border-[#352C26] flex items-center justify-between text-xs font-mono text-[#1C1917] dark:text-[#F5F0EB] tabular-nums">
                  <span>{resolvedMaterial.pageCount} Pages</span>
                  <span>{resolvedMaterial.fileSizeLabel} PDF</span>
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-[#1C1714] border border-[#FED7AA] dark:border-[#352C26] rounded-3xl p-5 sm:p-6 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C]">
                  <Sparkles className="w-4 h-4 text-[#EA580C] dark:text-[#FB923C]" aria-hidden="true" />
                  JEESTUDIO Student Account
                </div>
                <h2 className="font-display text-lg font-bold text-[#1C1917] dark:text-[#F5F0EB]">
                  Access All JEE Books, PYQs &amp; Formula Cards
                </h2>
                <p className="text-xs text-[#57534E] dark:text-[#B8ACA3] leading-relaxed">
                  Sign up once free to download verified Physics, Chemistry, and Mathematics PDFs and keep your bookmarks synced across mobile and desktop.
                </p>
              </div>
            )}

            <div className="hidden lg:block bg-[#FFF7ED] dark:bg-[#1C1714] border border-[#FED7AA] dark:border-[#352C26] rounded-2xl p-5 space-y-2.5 text-xs text-[#57534E] dark:text-[#B8ACA3]">
              <p className="font-semibold text-[#1C1917] dark:text-[#F5F0EB] flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-[#EA580C] dark:text-[#FB923C]" aria-hidden="true" />
                Why students register once
              </p>
              <ul className="space-y-1.5">
                <li>• Direct redirect to the exact PDF download page you chose</li>
                <li>• Mobile number &amp; class saved securely to your account</li>
                <li>• Cloud My Account bookmarks across 11th, 12th &amp; 12th+</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Primary Auth / Student Details Card */}
          <div className="lg:col-span-7 bg-white dark:bg-[#1C1714] border border-[#FED7AA] dark:border-[#352C26] rounded-3xl p-5 sm:p-8 shadow-sm">
            <div className="pb-4 border-b border-[#FED7AA]/70 dark:border-[#352C26]">
              <p className="text-xs font-semibold text-[#C2410C] dark:text-[#FB923C]">
                {isStep2
                  ? 'Step 2 of 2 · Complete Student Details'
                  : 'Step 1 of 2 · Student Sign Up'}
              </p>
              <h1
                id="signup-page-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1C1917] dark:text-[#F5F0EB]"
              >
                {isStep2
                  ? 'Enter Mobile Number & Class'
                  : 'Sign up free to download your JEE PDF'}
              </h1>
              <p className="mt-1 text-xs text-[#57534E] dark:text-[#B8ACA3]">
                {isStep2
                  ? 'Save your mobile number and class to complete your Google account setup, then go straight to your material download page.'
                  : 'Continue with Google in one tap or register with your student details below.'}
              </p>
            </div>

            {activeError && (
              <div
                role="alert"
                className="mt-4 p-3.5 text-xs font-medium text-red-800 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-xl break-words [overflow-wrap:anywhere]"
              >
                {activeError}
              </div>
            )}

            {isStep2 ? (
              <form onSubmit={handleGoogleCompletionSubmit} className="mt-5 space-y-4">
                <div className="p-3.5 bg-[#FFF7ED] dark:bg-[#241E1A] border border-[#FED7AA] dark:border-[#352C26] rounded-2xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 bg-white dark:bg-[#1C1714] border border-[#FED7AA] dark:border-[#352C26] text-[#EA580C] dark:text-[#FB923C] rounded-xl shrink-0">
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] truncate">
                        Google Verified: {user?.displayName || studentProfile?.displayName}
                      </p>
                      <p className="text-[11px] text-[#57534E] dark:text-[#B8ACA3] truncate">{user?.email}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void signOutUser()}
                    className="text-[11px] font-semibold text-[#C2410C] dark:text-[#FB923C] hover:underline shrink-0 cursor-pointer"
                  >
                    Switch Account
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="page-google-phone"
                    className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Phone
                      className="w-4 h-4 text-[#EA580C] dark:text-[#FB923C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="page-google-phone"
                      type="tel"
                      inputMode="tel"
                      required
                      value={googlePhone}
                      onChange={(e) => setGooglePhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full min-h-[46px] pl-10 pr-3.5 py-2.5 text-sm bg-[#FFFBF7] dark:bg-[#241E1A] border border-[#FED7AA] dark:border-[#352C26] rounded-xl text-[#1C1917] dark:text-[#F5F0EB] placeholder:text-[#78716C] focus:outline-none focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1.5">
                      Class / Batch
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {CLASS_OPTIONS.map((cls) => {
                        const active = googleClass === cls;
                        return (
                          <button
                            key={cls}
                            type="button"
                            onClick={() => setGoogleClass(cls)}
                            className={`min-h-[44px] text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#EA580C] text-white border-[#EA580C]'
                                : 'bg-[#FFFBF7] dark:bg-[#241E1A] text-[#57534E] dark:text-[#B8ACA3] border-[#FED7AA] dark:border-[#352C26] hover:text-[#1C1917] dark:hover:text-[#F5F0EB]'
                            }`}
                          >
                            {cls}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="page-google-city"
                      className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1.5"
                    >
                      City (Optional)
                    </label>
                    <input
                      id="page-google-city"
                      type="text"
                      value={googleCity}
                      onChange={(e) => setGoogleCity(e.target.value)}
                      placeholder="Kota, Delhi, Pune..."
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFBF7] dark:bg-[#241E1A] border border-[#FED7AA] dark:border-[#352C26] rounded-xl text-[#1C1917] dark:text-[#F5F0EB] placeholder:text-[#78716C] focus:outline-none focus:border-[#EA580C]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full min-h-[48px] flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-2xl shadow-sm disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  {authBusy
                    ? 'Saving Account & Preparing Download...'
                    : resolvedMaterial
                      ? 'Save & Go to Download Page'
                      : 'Complete Sign Up'}
                </button>
              </form>
            ) : (
              <div className="mt-5 space-y-5">
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#FFF7ED] via-[#FFEDD5]/70 to-[#FFF7ED] dark:from-[#2B1D14] dark:via-[#211813] dark:to-[#1C1714] border border-[#FDBA74] dark:border-[#EA580C]/55 shadow-sm space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#C2410C] dark:text-[#FB923C]">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      Recommended · Fastest 1-Tap Sign In
                    </span>
                    <span className="text-[11px] text-[#57534E] dark:text-[#D6CCC2]">
                      No password needed
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={authBusy}
                    onClick={signInWithGoogle}
                    className="group w-full min-h-[54px] flex items-center justify-center gap-3 px-5 py-3.5 text-sm sm:text-base font-bold text-[#1C1917] bg-white hover:bg-[#FFFBF7] border-2 border-[#EA580C]/80 dark:border-white rounded-2xl shadow-[0_6px_22px_-6px_rgba(234,88,12,0.4)] dark:shadow-[0_10px_28px_-6px_rgba(251,146,60,0.45)] hover:-translate-y-0.5 active:scale-[0.99] disabled:opacity-60 transition-all duration-150 cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#FFFBF7] border border-[#E7E5E4] flex items-center justify-center shrink-0 shadow-2xs">
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#4285F4"
                          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                        />
                      </svg>
                    </span>
                    <span>{authBusy ? 'Connecting Google...' : 'Continue with Google'}</span>
                  </button>
                </div>

                <div className="relative flex items-center justify-center">
                  <div className="border-t border-[#E7E5E4] dark:border-[#352C26] w-full" />
                  <span className="px-3 bg-white dark:bg-[#1C1714] text-[11px] font-medium text-[#57534E] dark:text-[#B8ACA3] whitespace-nowrap">
                    or continue manually with student details
                  </span>
                  <div className="border-t border-[#E7E5E4] dark:border-[#352C26] w-full" />
                </div>

                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#FFF7ED] dark:bg-[#241E1A] border border-[#FED7AA] dark:border-[#352C26] rounded-xl">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab('signup');
                      setLocalError(null);
                      clearAuthError();
                    }}
                    className={`min-h-[40px] text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      authTab === 'signup'
                        ? 'bg-[#EA580C] text-white shadow-xs'
                        : 'text-[#57534E] dark:text-[#B8ACA3] hover:text-[#1C1917] dark:hover:text-[#F5F0EB]'
                    }`}
                  >
                    Create Account
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthTab('login');
                      setLocalError(null);
                      clearAuthError();
                    }}
                    className={`min-h-[40px] text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      authTab === 'login'
                        ? 'bg-[#EA580C] text-white shadow-xs'
                        : 'text-[#57534E] dark:text-[#B8ACA3] hover:text-[#1C1917] dark:hover:text-[#F5F0EB]'
                    }`}
                  >
                    Existing Student Log In
                  </button>
                </div>

                {authTab === 'signup' ? (
                  <form onSubmit={handleEmailSignUpSubmit} noValidate className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="page-signup-name"
                          className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1"
                        >
                          Full Name
                        </label>
                        <input
                          id="page-signup-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Aarav Sharma"
                          className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFBF7] dark:bg-[#241E1A] border border-[#FED7AA] dark:border-[#352C26] rounded-xl text-[#1C1917] dark:text-[#F5F0EB] placeholder:text-[#78716C] focus:outline-none focus:border-[#EA580C]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="page-signup-email"
                          className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1"
                        >
                          Email Address
                        </label>
                        <input
                          id="page-signup-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="aarav@example.com"
                          className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFBF7] dark:bg-[#241E1A] border border-[#FED7AA] dark:border-[#352C26] rounded-xl text-[#1C1917] dark:text-[#F5F0EB] placeholder:text-[#78716C] focus:outline-none focus:border-[#EA580C]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="page-signup-mobile"
                          className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1"
                        >
                          Mobile Number
                        </label>
                        <input
                          id="page-signup-mobile"
                          type="tel"
                          inputMode="tel"
                          required
                          value={mobileNumber}
                          onChange={(e) => setMobileNumber(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFBF7] dark:bg-[#241E1A] border border-[#FED7AA] dark:border-[#352C26] rounded-xl text-[#1C1917] dark:text-[#F5F0EB] placeholder:text-[#78716C] focus:outline-none focus:border-[#EA580C]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="page-signup-city"
                          className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1"
                        >
                          City
                        </label>
                        <input
                          id="page-signup-city"
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Kota, Jaipur, Delhi..."
                          className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFBF7] dark:bg-[#241E1A] border border-[#FED7AA] dark:border-[#352C26] rounded-xl text-[#1C1917] dark:text-[#F5F0EB] placeholder:text-[#78716C] focus:outline-none focus:border-[#EA580C]"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1.5">
                        Class / Batch
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {CLASS_OPTIONS.map((cls) => {
                          const active = studentClass === cls;
                          return (
                            <button
                              key={cls}
                              type="button"
                              onClick={() => setStudentClass(cls)}
                              className={`min-h-[44px] text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#EA580C] text-white border-[#EA580C]'
                                  : 'bg-[#FFFBF7] dark:bg-[#241E1A] text-[#57534E] dark:text-[#B8ACA3] border-[#FED7AA] dark:border-[#352C26] hover:text-[#1C1917] dark:hover:text-[#F5F0EB]'
                              }`}
                            >
                              {cls}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="page-signup-password"
                          className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1"
                        >
                          Password
                        </label>
                        <div className="relative">
                          <input
                            id="page-signup-password"
                            type={showPassword ? 'text' : 'password'}
                            required
                            minLength={6}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Min 6 chars"
                            className="w-full min-h-[44px] pl-3.5 pr-10 py-2 text-sm bg-[#FFFBF7] dark:bg-[#241E1A] border border-[#FED7AA] dark:border-[#352C26] rounded-xl text-[#1C1917] dark:text-[#F5F0EB] placeholder:text-[#78716C] focus:outline-none focus:border-[#EA580C]"
                          />
                          <button
                            type="button"
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-[#57534E] dark:text-[#B8ACA3] hover:text-[#1C1917] dark:hover:text-[#F5F0EB] cursor-pointer"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="page-signup-confirm-password"
                          className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1"
                        >
                          Confirm Password
                        </label>
                        <input
                          id="page-signup-confirm-password"
                          type={showPassword ? 'text' : 'password'}
                          required
                          minLength={6}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Re-enter password"
                          className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFBF7] dark:bg-[#241E1A] border border-[#FED7AA] dark:border-[#352C26] rounded-xl text-[#1C1917] dark:text-[#F5F0EB] placeholder:text-[#78716C] focus:outline-none focus:border-[#EA580C]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={authBusy}
                      className="w-full min-h-[48px] flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-2xl shadow-sm disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      <Lock className="w-4 h-4" aria-hidden="true" />
                      {authBusy
                        ? 'Creating Account...'
                        : resolvedMaterial
                          ? 'Sign Up & Go to Download Page'
                          : 'Create Free Account'}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleEmailLoginSubmit} noValidate className="space-y-4">
                    <div>
                      <label
                        htmlFor="page-login-email"
                        className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1"
                      >
                        Email Address
                      </label>
                      <input
                        id="page-login-email"
                        type="email"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="aarav@example.com"
                        className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#FFFBF7] dark:bg-[#241E1A] border border-[#FED7AA] dark:border-[#352C26] rounded-xl text-[#1C1917] dark:text-[#F5F0EB] placeholder:text-[#78716C] focus:outline-none focus:border-[#EA580C]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="page-login-password"
                        className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1"
                      >
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="page-login-password"
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="Enter your password"
                          className="w-full min-h-[46px] pl-3.5 pr-10 py-2.5 text-sm bg-[#FFFBF7] dark:bg-[#241E1A] border border-[#FED7AA] dark:border-[#352C26] rounded-xl text-[#1C1917] dark:text-[#F5F0EB] placeholder:text-[#78716C] focus:outline-none focus:border-[#EA580C]"
                        />
                        <button
                          type="button"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-[#57534E] dark:text-[#B8ACA3] hover:text-[#1C1917] dark:hover:text-[#F5F0EB] cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={authBusy}
                      className="w-full min-h-[48px] flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-2xl shadow-sm disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      <Lock className="w-4 h-4" aria-hidden="true" />
                      {authBusy
                        ? 'Signing In...'
                        : resolvedMaterial
                          ? 'Log In & Open Download Page'
                          : 'Log In to My Account'}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
