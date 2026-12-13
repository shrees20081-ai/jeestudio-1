import type { MaterialType, SubjectType } from '../src/types.ts';

export interface AutofillMaterialMetadata {
  title: string;
  tag: 'JEE' | 'JEE Main' | 'JEE Advanced' | 'Both';
  category: MaterialType;
  subject: SubjectType;
  description: string;
  highlights: string[];
  chapterRows: { volume: string; chapters: string }[];
  seoTitle: string;
  seoDescription: string;
}

const VALID_TAGS: AutofillMaterialMetadata['tag'][] = [
  'JEE',
  'JEE Main',
  'JEE Advanced',
  'Both',
];

const VALID_CATEGORIES: MaterialType[] = [
  'Notes',
  'JEE Books',
  'Previous Year Papers',
  'Sample Papers',
  'Formula Cards',
];

const VALID_SUBJECTS: SubjectType[] = ['Physics', 'Chemistry', 'Mathematics', 'All'];

export function isQuestionPaperContext(
  category: MaterialType,
  title: string,
  filename: string,
): boolean {
  if (category === 'Previous Year Papers' || category === 'Sample Papers') {
    return true;
  }
  const combined = `${title} ${filename}`.toLowerCase();
  const paperSignals = [
    'question paper',
    'pyq',
    'previous year paper',
    'previous years paper',
    'mock test',
    'sample paper',
    'shift 1',
    'shift 2',
    'paper 1',
    'paper 2',
    'full syllabus test',
  ];
  const singleSubjectSignals = ['physics only', 'chemistry only', 'mathematics only', 'maths only'];
  if (singleSubjectSignals.some((s) => combined.includes(s))) return false;
  return paperSignals.some((signal) => combined.includes(signal));
}

export function normalizeAutofillResponse(
  rawInput: unknown,
  fallbackFilename: string,
): AutofillMaterialMetadata {
  const data =
    rawInput && typeof rawInput === 'object' ? (rawInput as Record<string, unknown>) : {};

  const cleanStem = fallbackFilename
    .replace(/\.pdf$/i, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const rawTitle = typeof data.title === 'string' ? data.title.trim() : '';
  const title = (rawTitle || cleanStem || 'JEE Study Material').slice(0, 140);

  const rawTag = typeof data.tag === 'string' ? data.tag.trim() : '';
  const tag = VALID_TAGS.includes(rawTag as AutofillMaterialMetadata['tag'])
    ? (rawTag as AutofillMaterialMetadata['tag'])
    : 'JEE';

  const rawCat = typeof data.category === 'string' ? data.category.trim() : '';
  const category: MaterialType = VALID_CATEGORIES.includes(rawCat as MaterialType)
    ? (rawCat as MaterialType)
    : 'Notes';

  const rawSubject = typeof data.subject === 'string' ? data.subject.trim() : '';
  let subject: SubjectType = VALID_SUBJECTS.includes(rawSubject as SubjectType)
    ? (rawSubject as SubjectType)
    : 'Physics';

  // Enforce user rule: subject is marked as 'All' for question papers
  if (isQuestionPaperContext(category, title, fallbackFilename)) {
    subject = 'All';
  }

  const rawDescription = typeof data.description === 'string' ? data.description.trim() : '';
  const description = (
    rawDescription ||
    `Download ${title} PDF for JEE Main and JEE Advanced preparation with organized chapter coverage and exam-ready practice.`
  ).slice(0, 560);

  const highlights = Array.isArray(data.highlights)
    ? data.highlights.map((h) => String(h).trim()).filter(Boolean).slice(0, 6)
    : [];

  const chapterRows = Array.isArray(data.chapterRows)
    ? data.chapterRows
        .map((row) => {
          const r = row as Record<string, unknown>;
          return {
            volume: String(r?.volume || '')
              .replace(/\|/g, '·')
              .replace(/\s+/g, ' ')
              .trim()
              .slice(0, 100),
            chapters: String(r?.chapters || '')
              .replace(/\|/g, ',')
              .replace(/\s+/g, ' ')
              .trim()
              .slice(0, 800),
          };
        })
        .filter((r) => r.volume && r.chapters)
        .slice(0, 15)
    : [];

  const rawSeoTitle = typeof data.seoTitle === 'string' ? data.seoTitle.trim() : '';
  const seoTitle = (rawSeoTitle || `${title} PDF | JEESTUDIO`).slice(0, 120);

  const rawSeoDesc = typeof data.seoDescription === 'string' ? data.seoDescription.trim() : '';
  const seoDescription = (
    rawSeoDesc || description
  )
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 160);

  return {
    title,
    tag,
    category,
    subject,
    description,
    highlights:
      highlights.length > 0
        ? highlights
        : [
            `Structured ${subject === 'All' ? 'Physics, Chemistry & Mathematics' : subject} coverage for ${tag}.`,
            'Clean printable PDF formatted for fast JEE revision.',
          ],
    chapterRows,
    seoTitle,
    seoDescription,
  };
}

export function extractJsonObjectFromText(rawText: string): unknown {
  const trimmed = rawText.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced?.[1]) {
      return JSON.parse(fenced[1].trim());
    }
    const start = trimmed.indexOf('{');
    const end = trimmed.lastIndexOf('}');
    if (start >= 0 && end > start) {
      return JSON.parse(trimmed.slice(start, end + 1));
    }
    throw new Error('AI response did not contain valid JSON metadata.');
  }
}
