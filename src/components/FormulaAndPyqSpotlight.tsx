import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Lightbulb,
  Lock,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCatalog } from '../context/CatalogContext';
import { FORMULA_CARDS_IMAGE } from '../data/jeeMaterialsData';
import { StudyMaterial, SubjectType } from '../types';
import { assetUrl } from '../utils/apiUrl';

interface FormulaAndPyqSpotlightProps {
  onJumpToMaterial: (material: StudyMaterial) => void;
}

const DECK_SUBJECTS: SubjectType[] = ['Physics', 'Chemistry', 'Mathematics'];

export function FormulaAndPyqSpotlight({
  onJumpToMaterial,
}: FormulaAndPyqSpotlightProps) {
  const { user, studentProfile, downloadMaterialPdf } = useAuth();
  const { materials } = useCatalog();
  const isAccountReady = Boolean(user && studentProfile?.profileCompleted);
  const [imageError, setImageError] = useState(false);
  const [activeSubject, setActiveSubject] = useState<SubjectType>('Physics');
  const [cardIndex, setCardIndex] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  const deckItems = useMemo(() => {
    const items: Array<{ material: StudyMaterial; pageIndex: number }> = [];
    materials
      .filter((m) => m.subject === activeSubject)
      .forEach((material) => {
        material.previewPages.forEach((_, pageIndex) => {
          items.push({ material, pageIndex });
        });
      });
    return items;
  }, [activeSubject, materials]);

  const currentEntry = deckItems[cardIndex % Math.max(1, deckItems.length)] || deckItems[0];
  const currentSheet = currentEntry?.material.previewPages[currentEntry.pageIndex];

  const handleSubjectSwitch = (subject: SubjectType) => {
    setActiveSubject(subject);
    setCardIndex(0);
    setShowSolution(false);
  };

  const handleStep = (delta: number) => {
    if (deckItems.length === 0) return;
    setCardIndex((prev) => (prev + delta + deckItems.length) % deckItems.length);
    setShowSolution(false);
  };

  return (
    <section
      id="formula-spotlight"
      aria-labelledby="spotlight-heading"
      className="bg-[#FFF7ED] dark:bg-[#17120F] border-b border-[#FED7AA] dark:border-[#352C26]"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] mb-2">
              5-Minute Revision Flashcards
            </p>
            <h2
              id="spotlight-heading"
              className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#1C1917] dark:text-[#F5F0EB]"
            >
              Practice formulas &amp; solved PYQs right here.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Choose subject flashcard deck"
            className="flex items-center gap-1.5 p-1.5 bg-white dark:bg-[#1C1714] border border-[#FED7AA] dark:border-[#352C26] rounded-2xl w-fit"
          >
            {DECK_SUBJECTS.map((subj) => (
              <button
                key={subj}
                type="button"
                role="tab"
                aria-selected={activeSubject === subj}
                onClick={() => handleSubjectSwitch(subj)}
                className={`px-4 py-1.5 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                  activeSubject === subj
                    ? 'bg-[#EA580C] text-white shadow-xs'
                    : 'text-[#57534E] dark:text-[#B8ACA3] hover:text-[#C2410C] dark:hover:text-[#FB923C]'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-white dark:bg-[#1C1714] border border-[#FED7AA] dark:border-[#352C26] rounded-3xl overflow-hidden shadow-xs flex flex-col justify-between">
            <div className="aspect-[4/3] bg-[#FFFBF7] dark:bg-[#261F1B] border-b border-[#FED7AA] dark:border-[#352C26]">
              {!imageError ? (
                <img
                  src={assetUrl(FORMULA_CARDS_IMAGE)}
                  alt="Printed JEE Physics and Calculus formula reference cards arranged on oak study surface"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-[#FFF7ED] to-white dark:from-[#261F1B] dark:to-[#1C1714]">
                  <span className="font-display text-lg font-bold text-[#1C1917] dark:text-[#F5F0EB]">
                    PCM Rapid Formula Cards
                  </span>
                </div>
              )}
            </div>

            <div className="p-6 flex flex-col justify-between flex-1">
              <div>
                <p className="text-xs font-semibold text-[#C2410C] dark:text-[#FB923C]">
                  Active Flashcard Pack
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#1C1917] dark:text-[#F5F0EB]">
                  {currentEntry?.material.title}
                </h3>
                <p className="mt-2 text-xs text-[#57534E] dark:text-[#B8ACA3]">
                  {currentEntry?.material.materialType} · {currentEntry?.material.pageCount} pages · {currentEntry?.material.fileSizeLabel}
                </p>
              </div>

              {currentEntry && (
                <div className="mt-5 pt-4 border-t border-[#E7E5E4] dark:border-[#352C26] flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onJumpToMaterial(currentEntry.material)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] bg-[#FFF7ED] dark:bg-[#261F1B] border border-[#FED7AA] dark:border-[#4A3325] hover:bg-[#FFEDD5] rounded-xl cursor-pointer"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    Open in Library
                  </button>
                  <button
                    type="button"
                    onClick={() => void downloadMaterialPdf(currentEntry.material)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-xl cursor-pointer"
                  >
                    {isAccountReady ? (
                      <>
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        Download PDF
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                        Sign Up to Download
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>

          {currentSheet && (
            <div className="lg:col-span-7 bg-white dark:bg-[#1C1714] border border-[#FED7AA] dark:border-[#352C26] rounded-3xl p-7 lg:p-9 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E7E5E4] dark:border-[#352C26]">
                  <span className="text-xs font-semibold text-[#C2410C] dark:text-[#FB923C]">
                    {activeSubject} Card {(cardIndex % deckItems.length) + 1} of {deckItems.length}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous study card"
                      onClick={() => handleStep(-1)}
                      className="p-2 rounded-xl border border-[#FED7AA] dark:border-[#4A3325] bg-[#FFF7ED] dark:bg-[#261F1B] text-[#C2410C] dark:text-[#FB923C] hover:bg-[#FFEDD5] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next study card"
                      onClick={() => handleStep(1)}
                      className="p-2 rounded-xl border border-[#FED7AA] dark:border-[#4A3325] bg-[#FFF7ED] dark:bg-[#261F1B] text-[#C2410C] dark:text-[#FB923C] hover:bg-[#FFEDD5] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-xl lg:text-2xl font-bold text-[#1C1917] dark:text-[#F5F0EB]">
                  {currentSheet.heading}
                </h3>

                <ul className="mt-4 space-y-2 text-sm text-[#57534E] dark:text-[#B8ACA3] leading-relaxed">
                  {currentSheet.keyPoints.map((pt) => (
                    <li key={pt} className="flex items-baseline gap-2.5">
                      <span className="text-[#EA580C] font-bold" aria-hidden="true">
                        •
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {currentSheet.formulas.length > 0 && (
                  <div className="mt-6 space-y-2">
                    <p className="text-xs font-semibold text-[#C2410C] dark:text-[#FB923C]">
                      Formula Quick-Recall
                    </p>
                    {currentSheet.formulas.map((formula) => (
                      <div
                        key={formula}
                        className="px-4 py-3 bg-[#FFF7ED] dark:bg-[#261F1B] border border-[#FED7AA] dark:border-[#352C26] rounded-xl font-mono text-xs lg:text-[13px] text-[#1C1917] dark:text-[#F5F0EB]"
                      >
                        {formula}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {currentSheet.sampleProblem && (
                <div className="mt-6 p-5 bg-[#FFFBF7] dark:bg-[#17120F] border border-[#E7E5E4] dark:border-[#352C26] rounded-2xl">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB]">
                      Try This Solved Problem
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowSolution((s) => !s)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] bg-[#FFF7ED] dark:bg-[#261F1B] border border-[#FED7AA] dark:border-[#4A3325] rounded-lg hover:bg-[#FFEDD5] cursor-pointer"
                    >
                      <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                      {showSolution ? 'Hide Solution' : 'Reveal Solution'}
                    </button>
                  </div>
                  <p className="mt-2.5 text-sm font-medium text-[#1C1917] dark:text-[#F5F0EB] leading-relaxed">
                    {currentSheet.sampleProblem.prompt}
                  </p>
                  {showSolution && (
                    <p className="mt-3 pt-3 border-t border-[#E7E5E4] dark:border-[#352C26] text-sm text-[#57534E] dark:text-[#B8ACA3] leading-relaxed">
                      <strong className="text-[#C2410C] dark:text-[#FB923C]">Solution: </strong>
                      {currentSheet.sampleProblem.solution}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
