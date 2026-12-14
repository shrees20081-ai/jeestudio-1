import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { trackGa4Event } from '../services/ga4';
import { apiUrl } from '../utils/apiUrl';

export const CONTACT_EMAIL = 'webpro.devolopers@gmail.com';

interface InfoSubNavProps {
  activePage: 'about' | 'contact' | 'privacy';
  onNavigateHome: (sectionId?: string) => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onNavigatePrivacy: () => void;
}

function InfoPageHeaderBar({
  activePage,
  onNavigateHome,
  onNavigateAbout,
  onNavigateContact,
  onNavigatePrivacy,
}: InfoSubNavProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E7E5E4] dark:border-[#352C26]">
      <button
        type="button"
        onClick={() => onNavigateHome('library')}
        className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 -ml-3 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] hover:text-[#EA580C] hover:underline cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        Back to Study Library
      </button>

      <nav aria-label="Information pages" className="flex items-center gap-5 text-xs font-medium">
        <a
          href="/about"
          onClick={(e) => {
            e.preventDefault();
            onNavigateAbout();
          }}
          aria-current={activePage === 'about' ? 'page' : undefined}
          className={`py-2 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 ${
            activePage === 'about'
              ? 'font-semibold text-[#C2410C] dark:text-[#FB923C] underline'
              : 'text-[#57534E] dark:text-[#B8ACA3] hover:text-[#EA580C] dark:hover:text-[#FB923C]'
          }`}
        >
          About
        </a>
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigateContact();
          }}
          aria-current={activePage === 'contact' ? 'page' : undefined}
          className={`py-2 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 ${
            activePage === 'contact'
              ? 'font-semibold text-[#C2410C] dark:text-[#FB923C] underline'
              : 'text-[#57534E] dark:text-[#B8ACA3] hover:text-[#EA580C] dark:hover:text-[#FB923C]'
          }`}
        >
          Contact
        </a>
        <a
          href="/privacy-policy"
          onClick={(e) => {
            e.preventDefault();
            onNavigatePrivacy();
          }}
          aria-current={activePage === 'privacy' ? 'page' : undefined}
          className={`py-2 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 ${
            activePage === 'privacy'
              ? 'font-semibold text-[#C2410C] dark:text-[#FB923C] underline'
              : 'text-[#57534E] dark:text-[#B8ACA3] hover:text-[#EA580C] dark:hover:text-[#FB923C]'
          }`}
        >
          Privacy Policy
        </a>
      </nav>
    </div>
  );
}

interface AboutPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onNavigatePrivacy: () => void;
  onNavigateElectrostatics: () => void;
}

const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'Curated Physics, Chemistry & Mathematics Archive',
    body: 'Every resource is organized by exam track (JEE Main & JEE Advanced), subject, and format—covering standard textbooks, subject-wise chapter notes, solved 2024–2026 January & April PYQs, sample papers, and high-yield formula sheets.',
  },
  {
    number: '02',
    title: 'Subject-Wise Revision Notes & Interactive Guides',
    body: 'Key chapters such as Electrostatics combine concise concept breakdowns, worked PYQ walkthroughs, and dedicated subject-wise notes cards so students spend time solving rather than hunting across broken links.',
  },
  {
    number: '03',
    title: 'Synced Student Locker Across Devices',
    body: 'Once signed in, aspirants can bookmark important packs and revisit download history from mobile or desktop without losing track of what they have already practiced.',
  },
  {
    number: '04',
    title: 'Student-Driven Material Requests',
    body: 'Missing a specific shift paper, coaching revision booklet, or topic sheet? Students can submit direct requests or email our curation team so the library keeps pace with the latest NTA syllabus.',
  },
];

export function AboutPage({
  onNavigateHome,
  onNavigateAbout,
  onNavigateContact,
  onNavigatePrivacy,
  onNavigateElectrostatics,
}: AboutPageProps) {
  return (
    <section
      aria-labelledby="about-page-heading"
      className="bg-[#FFFBF7] dark:bg-[#120F0D] py-8 sm:py-12 px-4 sm:px-6 lg:px-10"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <InfoPageHeaderBar
          activePage="about"
          onNavigateHome={onNavigateHome}
          onNavigateAbout={onNavigateAbout}
          onNavigateContact={onNavigateContact}
          onNavigatePrivacy={onNavigatePrivacy}
        />

        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-medium text-[#C2410C] dark:text-[#FB923C]">
            About JEESTUDIO · JEE Main &amp; Advanced Study Library
          </p>
          <h1
            id="about-page-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917] dark:text-[#F5F0EB] text-balance"
          >
            Organized JEE books, solved PYQs, and formula sheets in one place
          </h1>
          <p className="text-base text-[#57534E] dark:text-[#B8ACA3] leading-relaxed">
            JEESTUDIO was built for Class 11, Class 12, and dropper JEE aspirants who want clean,
            reliably indexed PDF study packs instead of scattered folders and dead mirror links.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[#E7E5E4] dark:border-[#352C26]">
          <div>
            <p className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F5F0EB] tabular-nums">
              3 Subjects
            </p>
            <p className="mt-1 text-xs text-[#57534E] dark:text-[#B8ACA3]">
              Physics, Chemistry, and Mathematics coverage
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F5F0EB] tabular-nums">
              2024–2026
            </p>
            <p className="mt-1 text-xs text-[#57534E] dark:text-[#B8ACA3]">
              Solved Jan &amp; Apr JEE Main + Advanced PYQ archives
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F5F0EB] tabular-nums">
              5 Formats
            </p>
            <p className="mt-1 text-xs text-[#57534E] dark:text-[#B8ACA3]">
              Books, PYQs, Sample Papers, Notes &amp; Formula Cards
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#E7E5E4] dark:divide-[#352C26] border-b border-[#E7E5E4] dark:border-[#352C26]">
          {ABOUT_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
            >
              <div className="md:col-span-5 flex items-baseline gap-3">
                <span className="font-mono text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] tabular-nums">
                  {pillar.number}.
                </span>
                <h2 className="font-display text-lg font-bold text-[#1C1917] dark:text-[#F5F0EB]">
                  {pillar.title}
                </h2>
              </div>
              <p className="md:col-span-7 text-sm text-[#57534E] dark:text-[#B8ACA3] leading-relaxed">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-[#1C1714] border border-[#E7E5E4] dark:border-[#352C26] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl font-bold text-[#1C1917] dark:text-[#F5F0EB]">
              Ready to jump back into revision?
            </h2>
            <p className="text-sm text-[#57534E] dark:text-[#B8ACA3]">
              Explore the full library, read the Electrostatics guide, or write to us at{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-[#C2410C] dark:text-[#FB923C] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigateHome('library')}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Browse Study Library
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNavigateElectrostatics}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] bg-[#FFF7ED] dark:bg-[#261F1B] border border-[#FED7AA] dark:border-[#4A3325] hover:bg-[#FFEDD5] dark:hover:bg-[#352C26] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Electrostatics Guide
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ContactPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onNavigatePrivacy: () => void;
}

const INQUIRY_TOPICS = [
  'General Support & Account Help',
  'Report Broken Link or PDF Issue',
  'Request JEE Book / PYQ Paper',
  'Copyright / Content Removal',
  'Academic Collaboration',
] as const;

export function ContactPage({
  onNavigateHome,
  onNavigateAbout,
  onNavigateContact,
  onNavigatePrivacy,
}: ContactPageProps) {
  const { user, studentProfile } = useAuth();

  const [name, setName] = useState(studentProfile?.displayName || user?.displayName || '');
  const [email, setEmail] = useState(studentProfile?.email || user?.email || '');
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback: open mail client if clipboard unavailable
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitted(false);

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setFormError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Please enter a valid email address so we can reply.');
      return;
    }
    if (cleanMessage.length < 5) {
      setFormError('Please write a brief message (at least 5 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (user) {
        try {
          const token = await user.getIdToken();
          headers.Authorization = `Bearer ${token}`;
        } catch {
          // Submit unauthenticated contact inquiry cleanly
        }
      }

      const resp = await fetch(apiUrl('/api/students/requests'), {
        method: 'POST',
        headers,
        body: JSON.stringify({
          studentName: cleanName,
          email: cleanEmail,
          materialTitle: `Contact: ${topic}`,
          subject: 'Physics',
          examTrack: 'Both',
          notes: cleanMessage,
        }),
      });

      if (!resp.ok) {
        const data = (await resp.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || 'Unable to send your message right now.');
      }

      trackGa4Event('contact_submit', { topic });
      setSubmitted(true);
      setMessage('');
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : `Unable to submit form. Please email ${CONTACT_EMAIL}.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="contact-page-heading"
      className="bg-[#FFFBF7] dark:bg-[#120F0D] py-8 sm:py-12 px-4 sm:px-6 lg:px-10"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <InfoPageHeaderBar
          activePage="contact"
          onNavigateHome={onNavigateHome}
          onNavigateAbout={onNavigateAbout}
          onNavigateContact={onNavigateContact}
          onNavigatePrivacy={onNavigatePrivacy}
        />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-medium text-[#C2410C] dark:text-[#FB923C]">
            Contact JEESTUDIO · Student &amp; Academic Support
          </p>
          <h1
            id="contact-page-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917] dark:text-[#F5F0EB] text-balance"
          >
            Questions, PDF feedback, or support
          </h1>
          <p className="text-base text-[#57534E] dark:text-[#B8ACA3] leading-relaxed">
            Reach our team directly by email or submit a quick note below for missing JEE papers,
            account questions, or content removal requests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-[#1C1714] border border-[#FED7AA] dark:border-[#352C26] rounded-2xl p-6 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#C2410C] dark:text-[#FB923C]">
                  Direct Support Email
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="block font-mono text-sm sm:text-base font-semibold text-[#1C1917] dark:text-[#F5F0EB] hover:text-[#EA580C] dark:hover:text-[#FB923C] break-all transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('JEESTUDIO Support Inquiry')}`}
                  className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Email Us Directly
                </a>

                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] bg-[#FFF7ED] dark:bg-[#261F1B] border border-[#FED7AA] dark:border-[#4A3325] hover:bg-[#FFEDD5] dark:hover:bg-[#352C26] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Email Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#E7E5E4] dark:border-[#352C26] text-sm">
              <div>
                <h2 className="font-display font-bold text-[#1C1917] dark:text-[#F5F0EB]">
                  Typical response time
                </h2>
                <p className="mt-1 text-xs text-[#57534E] dark:text-[#B8ACA3] leading-relaxed">
                  Messages sent to {CONTACT_EMAIL} are reviewed daily and typically answered within
                  24–48 hours.
                </p>
              </div>

              <div>
                <h2 className="font-display font-bold text-[#1C1917] dark:text-[#F5F0EB]">
                  When writing about a PDF
                </h2>
                <p className="mt-1 text-xs text-[#57534E] dark:text-[#B8ACA3] leading-relaxed">
                  Please include the material title or page URL so our team can verify and update the
                  document quickly.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-[#1C1714] border border-[#E7E5E4] dark:border-[#352C26] rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#1C1917] dark:text-[#F5F0EB]">
              Send a message
            </h2>
            <p className="mt-1 text-xs text-[#57534E] dark:text-[#B8ACA3]">
              Your inquiry is logged for our team and routed to {CONTACT_EMAIL}.
            </p>

            {formError && (
              <div
                role="alert"
                className="mt-4 p-3.5 text-xs font-medium text-red-800 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-xl"
              >
                {formError}
              </div>
            )}

            {submitted && (
              <div
                role="status"
                className="mt-4 p-4 bg-[#FFF7ED] dark:bg-[#261F1B] border border-[#FDBA74] dark:border-[#6B3E21] rounded-xl space-y-1.5"
              >
                <p className="text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Message received by JEESTUDIO
                </p>
                <p className="text-xs text-[#57534E] dark:text-[#B8ACA3]">
                  Thank you for reaching out. For urgent follow-ups, you can also email{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-semibold text-[#C2410C] dark:text-[#FB923C] underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </div>
            )}

            <form onSubmit={handleContactSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Sharma"
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFBF7] dark:bg-[#241E1A] border border-[#E7E5E4] dark:border-[#352C26] rounded-xl text-[#1C1917] dark:text-[#F5F0EB] placeholder:text-[#78716C] focus:outline-none focus:border-[#EA580C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFBF7] dark:bg-[#241E1A] border border-[#E7E5E4] dark:border-[#352C26] rounded-xl text-[#1C1917] dark:text-[#F5F0EB] placeholder:text-[#78716C] focus:outline-none focus:border-[#EA580C]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1.5"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFBF7] dark:bg-[#241E1A] border border-[#E7E5E4] dark:border-[#352C26] rounded-xl text-[#1C1917] dark:text-[#F5F0EB] focus:outline-none focus:border-[#EA580C]"
                >
                  {INQUIRY_TOPICS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your question, missing JEE material, or feedback..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFFBF7] dark:bg-[#241E1A] border border-[#E7E5E4] dark:border-[#352C26] rounded-xl text-[#1C1917] dark:text-[#F5F0EB] placeholder:text-[#78716C] focus:outline-none focus:border-[#EA580C]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-xl transition-colors disabled:opacity-60 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                {submitting ? 'Sending Message...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

interface PrivacyPolicyPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onNavigatePrivacy: () => void;
}

const PRIVACY_SECTIONS = [
  {
    number: '01',
    title: 'Information We Collect',
    paragraphs: [
      'When you create or complete a JEESTUDIO student account, we collect the details you provide: your name, email address, mobile number, academic class/batch (11th, 12th, or 12th +), and optional city.',
      'If you sign in with Google, we receive your verified display name, email address, and profile avatar URL from Google Authentication. We also record your saved bookmarks, PDF download history, and any material requests or contact messages you submit.',
    ],
  },
  {
    number: '02',
    title: 'How We Use Student Data',
    paragraphs: [
      'We use your information strictly to authenticate your student account, unlock PDF downloads, sync bookmarks and recent study materials across sessions, respond to material or support requests, and protect the platform against automated scraping or abuse.',
      'JEESTUDIO does not sell, rent, or trade student emails, mobile numbers, or personal study histories to third-party advertisers or data brokers.',
    ],
  },
  {
    number: '03',
    title: 'Authentication & Security Practices',
    paragraphs: [
      'Google Sign-In is handled over encrypted OAuth 2.0 tokens via Supabase Authentication. For email-based accounts, passwords are hashed using modern cryptographic key derivation and are never stored in plain text or returned in API responses.',
      'Cloud records in Supabase PostgreSQL enforce Row Level Security (RLS) access policies so each signed-in student can access only their own profile, bookmarks, and download history.',
    ],
  },
  {
    number: '04',
    title: 'Local Storage, Preferences & Analytics',
    paragraphs: [
      'We use browser storage to remember your light/dark reading theme preference, active sign-in session state, and pending material redirect after login.',
      'Aggregated traffic and search analytics help us understand which JEE chapters, books, and solved PYQ sets students search for most so we can prioritize missing study resources.',
    ],
  },
  {
    number: '05',
    title: 'External PDF Links & Third-Party Services',
    paragraphs: [
      'Some library entries link to publicly accessible PDF files hosted on external platforms. When you open an external resource, that provider’s own privacy and security policies apply.',
    ],
  },
  {
    number: '06',
    title: 'Data Retention, Access & Deletion Rights',
    paragraphs: [
      'You can remove individual entries from your download history or clear bookmarks directly inside My Account at any time.',
      `If you would like to export, update, or permanently delete your JEESTUDIO student account and associated records, email ${CONTACT_EMAIL} from your registered address.`,
    ],
  },
  {
    number: '07',
    title: 'Policy Updates & Contact',
    paragraphs: [
      'We may revise this Privacy Policy when new study tools or account capabilities are introduced. Any material updates will be reflected by the revision date shown at the top of this page.',
      `For privacy questions or takedown requests, contact ${CONTACT_EMAIL}.`,
    ],
  },
];

export function PrivacyPolicyPage({
  onNavigateHome,
  onNavigateAbout,
  onNavigateContact,
  onNavigatePrivacy,
}: PrivacyPolicyPageProps) {
  return (
    <section
      aria-labelledby="privacy-page-heading"
      className="bg-[#FFFBF7] dark:bg-[#120F0D] py-8 sm:py-12 px-4 sm:px-6 lg:px-10"
    >
      <div className="max-w-4xl mx-auto space-y-10">
        <InfoPageHeaderBar
          activePage="privacy"
          onNavigateHome={onNavigateHome}
          onNavigateAbout={onNavigateAbout}
          onNavigateContact={onNavigateContact}
          onNavigatePrivacy={onNavigatePrivacy}
        />

        <div className="space-y-3">
          <p className="text-xs font-medium text-[#C2410C] dark:text-[#FB923C]">
            Privacy Policy · Updated December 2026
          </p>
          <h1
            id="privacy-page-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917] dark:text-[#F5F0EB] text-balance"
          >
            How JEESTUDIO collects, protects, and uses student information
          </h1>
          <p className="text-base text-[#57534E] dark:text-[#B8ACA3] leading-relaxed">
            This policy explains what information is stored when you browse JEE study PDFs, create a
            student account, or contact our team.
          </p>
        </div>

        <div className="divide-y divide-[#E7E5E4] dark:divide-[#352C26] border-y border-[#E7E5E4] dark:border-[#352C26]">
          {PRIVACY_SECTIONS.map((sec) => (
            <article key={sec.number} className="py-6 space-y-2.5">
              <h2 className="font-display text-lg font-bold text-[#1C1917] dark:text-[#F5F0EB] flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] tabular-nums">
                  {sec.number}.
                </span>
                <span>{sec.title}</span>
              </h2>
              <div className="space-y-2.5 pl-0 sm:pl-7 max-w-[70ch]">
                {sec.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-sm text-[#57534E] dark:text-[#B8ACA3] leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="bg-white dark:bg-[#1C1714] border border-[#E7E5E4] dark:border-[#352C26] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-bold text-[#1C1917] dark:text-[#F5F0EB]">
              Need help with your account data?
            </h2>
            <p className="mt-1 text-xs text-[#57534E] dark:text-[#B8ACA3]">
              Write directly to{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-[#C2410C] dark:text-[#FB923C] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{' '}
              or open our Contact page.
            </p>
          </div>
          <button
            type="button"
            onClick={onNavigateContact}
            className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Go to Contact Page
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
