import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  Lock,
  ShieldCheck,
  Table2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCatalog } from '../context/CatalogContext';
import { StudyMaterial } from '../types';
import { isStudentAccountComplete } from '../utils/studentAuth';

interface MaterialDownloadPageProps {
  material: StudyMaterial;
  justSignedUp: boolean;
  onNavigateHome: (sectionId?: string) => void;
  onOpenDownloadPage: (material: StudyMaterial) => void;
  onOpenGuideRoute: (route: string) => void;
  onOpenAccount: () => void;
}

export function MaterialDownloadPage({
  material,
  justSignedUp,
  onNavigateHome,
  onOpenDownloadPage,
  onOpenGuideRoute,
  onOpenAccount,
}: MaterialDownloadPageProps) {
  const {
    user,
    studentProfile,
    downloadMaterialPdf,
    toggleBookmark,
    isBookmarked,
  } = useAuth();
  const { materials } = useCatalog();

  const isAccountReady = isStudentAccountComplete(Boolean(user), studentProfile);
  const bookmarked = isBookmarked(material.id);
  const [downloadedCount, setDownloadedCount] = useState(0);

  const relatedMaterials = useMemo(() => {
    return materials
      .filter(
        (item) =>
          item.id !== material.id &&
          (item.subject === material.subject ||
            item.subject === 'All' ||
            material.subject === 'All' ||
            item.materialType === material.materialType),
      )
      .slice(0, 3);
  }, [material.id, material.materialType, material.subject, materials]);

  const handleDownloadClick = async () => {
    const ok = await downloadMaterialPdf(material);
    if (ok) {
      setDownloadedCount((c) => c + 1);
    }
  };

  const highlightList =
    material.highlights && material.highlights.length > 0
      ? material.highlights
      : material.previewPages[0]?.keyPoints || [];

  return (
    <section
      aria-labelledby="download-page-heading"
      className="min-h-[calc(100vh-8rem)] bg-gradient-to-b from-[#FFF7ED] via-[#FFFBF7] to-[#FFFBF7] dark:from-[#1C1511] dark:via-[#120F0D] dark:to-[#120F0D] pb-24 md:pb-16"
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10 space-y-6">
        {/* Top Breadcrumb + Back Link */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigateHome('library')}
            className="inline-flex items-center gap-2 min-h-[44px] px-2 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] hover:text-[#EA580C] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Study Library
          </button>

          {isAccountReady && (
            <button
              type="button"
              onClick={onOpenAccount}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] bg-white dark:bg-[#1C1714] border border-[#FED7AA] dark:border-[#352C26] hover:bg-[#FFF7ED] dark:hover:bg-[#261F1B] rounded-xl cursor-pointer"
            >
              <FolderOpen className="w-4 h-4 text-[#EA580C] dark:text-[#FB923C]" aria-hidden="true" />
              Open My Account
            </button>
          )}
        </div>

        {/* Success Banner after Signup / Download */}
        {(justSignedUp || downloadedCount > 0) && isAccountReady && (
          <div className="p-4 sm:p-5 bg-[#FFEDD5] dark:bg-[#2E2118] border border-[#FDBA74] dark:border-[#6B3E21] rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9A3412] dark:text-[#FDBA74]">
            <div className="flex items-start sm:items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <div>
                <p className="font-bold text-sm text-[#1C1917] dark:text-[#F5F0EB]">
                  {downloadedCount > 0
                    ? material.externalUrl && !material.hasAttachedPdf
                      ? 'Opening verified external material link!'
                      : 'Your PDF is downloading now!'
                    : 'Account verified & PDF unlocked!'}
                </p>
                <p className="text-xs text-[#57534E] dark:text-[#B8ACA3] mt-0.5">
                  Signed in as {studentProfile?.displayName} ({studentProfile?.mobileNumber}
                  {studentProfile?.studentClass ? ` · Class ${studentProfile.studentClass}` : ''}).
                  Saved automatically in My Account.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Primary Material Download Card */}
        <article className="bg-white dark:bg-[#1C1714] border border-[#FED7AA] dark:border-[#352C26] rounded-3xl overflow-hidden shadow-sm">
          <div className="px-5 sm:px-8 py-4 bg-[#FFF7ED] dark:bg-[#261F1B] border-b border-[#FED7AA] dark:border-[#352C26] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] dark:text-[#B8ACA3]">
              <span className="font-semibold text-[#C2410C] dark:text-[#FB923C]">
                {material.subject === 'All' ? 'All Subjects (PCM)' : material.subject}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#1C1917] dark:text-[#F5F0EB]">{material.materialType}</span>
              <span aria-hidden="true">·</span>
              <span>{material.tag || (material.examTrack === 'Both' ? 'JEE Main & Adv' : material.examTrack)}</span>
            </div>

            <span className="font-mono text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] tabular-nums">
              {material.pageCount} Pages · {material.fileSizeLabel}
            </span>
          </div>

          <div className="p-5 sm:p-8 space-y-6">
            <div className="space-y-3">
              <h1
                id="download-page-heading"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1917] dark:text-[#F5F0EB] leading-tight"
              >
                {material.title}
              </h1>
              <p className="text-xs text-[#57534E] dark:text-[#B8ACA3]">
                {material.authorOrSource} · {material.dateUploaded || material.editionOrYear} ·{' '}
                <span className="font-mono">{material.filename}</span>
              </p>
              <p className="text-sm text-[#57534E] dark:text-[#B8ACA3] leading-relaxed max-w-3xl">
                {material.summary}
              </p>
            </div>

            {/* Primary CTA Row (Desktop + Tablet) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleDownloadClick}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-2xl shadow-sm transition-colors cursor-pointer"
              >
                {isAccountReady ? (
                  <>
                    {material.externalUrl && !material.hasAttachedPdf ? (
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Download className="w-4 h-4" aria-hidden="true" />
                    )}
                    {downloadedCount > 0 || justSignedUp
                      ? 'Download PDF Again'
                      : material.externalUrl && !material.hasAttachedPdf
                        ? 'Open External PDF Link'
                        : 'Download Verified PDF'}
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" aria-hidden="true" />
                    Sign Up to Download PDF
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => void toggleBookmark(material)}
                className={`min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold rounded-2xl border transition-colors cursor-pointer ${
                  bookmarked
                    ? 'bg-[#EA580C] border-[#EA580C] text-white'
                    : 'bg-[#FFFBF7] dark:bg-[#120F0D] border-[#FED7AA] dark:border-[#352C26] text-[#C2410C] dark:text-[#FB923C] hover:bg-[#FFF7ED] dark:hover:bg-[#261F1B]'
                }`}
              >
                <Bookmark className="w-4 h-4" aria-hidden="true" />
                {bookmarked ? 'Saved in My Account' : 'Save to My Account'}
              </button>

              {material.guideRoute && (
                <button
                  type="button"
                  onClick={() => onOpenGuideRoute(material.guideRoute!)}
                  className="min-h-[48px] inline-flex items-center justify-center gap-1.5 px-5 py-3 text-xs font-semibold text-[#1C1917] dark:text-[#F5F0EB] bg-white dark:bg-[#1C1714] border border-[#E7E5E4] dark:border-[#352C26] hover:border-[#EA580C] rounded-2xl transition-colors cursor-pointer"
                >
                  Open Interactive Study Guide
                  <ArrowUpRight className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Syllabus & Included Key Notes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#FED7AA]/70 dark:border-[#352C26]">
              <div className="bg-[#FFFBF7] dark:bg-[#17120F] border border-[#FED7AA] dark:border-[#352C26] rounded-2xl p-5 space-y-3">
                <p className="text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
                  Chapters &amp; Topics Included
                </p>
                <ul className="space-y-2 text-xs text-[#1C1917] dark:text-[#E7E5E4]">
                  {material.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2">
                      <span className="text-[#EA580C] font-bold">•</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FFF7ED] dark:bg-[#261F1B] border border-[#FED7AA] dark:border-[#352C26] rounded-2xl p-5 space-y-3">
                <p className="text-xs font-semibold text-[#C2410C] dark:text-[#FB923C] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
                  Content Review &amp; Highlights
                </p>
                <ul className="space-y-2 text-xs text-[#57534E] dark:text-[#B8ACA3]">
                  {highlightList.slice(0, 5).map((pt) => (
                    <li key={pt} className="leading-relaxed">
                      • {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Optional Chapter Breakdown Table for uploaded materials */}
            {material.chapterRows && material.chapterRows.length > 0 && (
              <div className="bg-[#FFFBF7] dark:bg-[#17120F] border border-[#FED7AA] dark:border-[#352C26] rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 bg-[#FFF7ED] dark:bg-[#261F1B] border-b border-[#FED7AA] dark:border-[#352C26] flex items-center gap-2 text-xs font-semibold text-[#C2410C] dark:text-[#FB923C]">
                  <Table2 className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
                  Chapter Breakdown
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-white dark:bg-[#1C1714] text-[#57534E] dark:text-[#B8ACA3] border-b border-[#FED7AA] dark:border-[#352C26]">
                      <tr>
                        <th scope="col" className="px-5 py-3 font-semibold">Volume / Module</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Included Chapters</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#FED7AA]/60 dark:divide-[#352C26]">
                      {material.chapterRows.map((row, idx) => (
                        <tr key={`${row.volume}-${idx}`}>
                          <th
                            scope="row"
                            className="px-5 py-3 font-semibold text-[#1C1917] dark:text-[#F5F0EB] whitespace-nowrap align-top"
                          >
                            {row.volume}
                          </th>
                          <td className="px-5 py-3 text-[#57534E] dark:text-[#B8ACA3] leading-relaxed">
                            {row.chapters}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Related Materials */}
        {relatedMaterials.length > 0 && (
          <div className="space-y-4 pt-2">
            <h2 className="font-display text-lg font-bold text-[#1C1917] dark:text-[#F5F0EB]">
              More {material.subject === 'All' ? 'PCM' : material.subject} &amp; {material.materialType} Packs
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedMaterials.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onOpenDownloadPage(rel)}
                  className="text-left bg-white dark:bg-[#1C1714] border border-[#FED7AA] dark:border-[#352C26] hover:border-[#EA580C] rounded-2xl p-4 space-y-2 transition-colors cursor-pointer group"
                >
                  <p className="text-[11px] font-semibold text-[#C2410C] dark:text-[#FB923C]">
                    {rel.subject === 'All' ? 'All Subjects' : rel.subject} · {rel.materialType}
                  </p>
                  <p className="font-display text-sm font-bold text-[#1C1917] dark:text-[#F5F0EB] group-hover:text-[#C2410C] dark:group-hover:text-[#FB923C] line-clamp-2">
                    {rel.title}
                  </p>
                  <p className="text-[11px] font-mono text-[#57534E] dark:text-[#B8ACA3]">
                    {rel.pageCount} pp · {rel.fileSizeLabel}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky Mobile Download CTA Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#1C1714]/95 backdrop-blur-md border-t border-[#FED7AA] dark:border-[#352C26] px-4 py-3 shadow-lg">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => void toggleBookmark(material)}
            aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark material'}
            className={`min-w-[48px] min-h-[48px] flex items-center justify-center rounded-xl border transition-colors cursor-pointer shrink-0 ${
              bookmarked
                ? 'bg-[#EA580C] border-[#EA580C] text-white'
                : 'bg-[#FFF7ED] dark:bg-[#261F1B] border-[#FED7AA] dark:border-[#4A3325] text-[#C2410C] dark:text-[#FB923C]'
            }`}
          >
            <Bookmark className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleDownloadClick}
            className="flex-1 h-12 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] active:scale-[0.98] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            {isAccountReady ? (
              material.externalUrl && !material.hasAttachedPdf ? (
                <>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  Open External PDF Link
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download PDF ({material.fileSizeLabel})
                </>
              )
            ) : (
              <>
                <Lock className="w-4 h-4" aria-hidden="true" />
                Sign Up to Download
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
